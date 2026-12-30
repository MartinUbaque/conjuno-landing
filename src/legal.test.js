import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { after, describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { build } from "vite";
import {
  PREVIEW_MODE,
  fillLegalText,
  legalPlugin,
  loadLegalPages,
  readLegalSource,
} from "../scripts/legal.mjs";
import { writeRoutes } from "../scripts/spa-fallback.mjs";
import viteConfig, { contactPlugin } from "../vite.config.js";
import { DEMO_MAILTO, SALES_EMAIL, SITE_DESCRIPTION } from "./content.js";
import { datosEmpresa } from "./legal/datos-empresa.js";
import { legalPageFor, legalPages } from "./legal/pages.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const tmp = mkdtempSync(join(tmpdir(), "conjuno-legal-"));
after(() => rmSync(tmp, { recursive: true, force: true }));

const sinDatos = Object.fromEntries(
  Object.keys(datosEmpresa).map((key) => [key, ""]),
);
const datosPrueba = Object.fromEntries(
  Object.keys(datosEmpresa).map((key) => [key, `PRUEBA-${key}`]),
);

function buildSite(outDir, datos, mode = "production") {
  return build({
    root,
    configFile: false,
    logLevel: "silent",
    mode,
    plugins: [contactPlugin(), legalPlugin({ datos }), react()],
    build: { outDir, emptyOutDir: true },
  });
}

function readTree(dir) {
  return readdirSync(dir, { recursive: true })
    .filter((name) => /\.(html|js|css)$/.test(name))
    .map((name) => readFileSync(join(dir, name), "utf8"))
    .join("\n");
}

describe("textos legales", () => {
  it("define las tres rutas, también con barra final y .html", () => {
    assert.deepEqual(
      legalPages.map((page) => page.path),
      ["/terms", "/privacy", "/refunds"],
    );
    for (const page of legalPages) {
      for (const suffix of ["", "/", ".html"]) {
        assert.equal(legalPageFor(page.path + suffix), page);
      }
    }
    assert.equal(legalPageFor("/"), undefined);
    assert.equal(legalPageFor("/terms/otra"), undefined);
  });

  it("no trae notas internas", () => {
    for (const page of legalPages) {
      const source = readLegalSource(page.file);
      assert.match(source, /^# /);
      assert.doesNotMatch(source, /<!--|-->|notas internas|borrador|abogado/i);
    }
  });

  it("enlaza solo a rutas reales del sitio o a https", () => {
    const paths = legalPages.map((page) => page.path);
    for (const page of loadLegalPages({ datos: sinDatos, allowPending: true })) {
      const links = [...page.html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
      const internal = links.filter((href) => !href.startsWith("https://"));
      assert.deepEqual(
        [...new Set(internal)].sort(),
        paths.filter((path) => path !== page.path).sort(),
      );
    }
  });

  it("aplica cada dato y distingue el alcance de Apple y el de Wompi", () => {
    const pages = loadLegalPages({ datos: datosPrueba });
    const all = pages.map((page) => page.html).join("\n");
    for (const value of Object.values(datosPrueba)) {
      assert.ok(all.includes(value), `falta ${value}`);
    }
    for (const page of pages) {
      assert.ok(page.html.includes(datosPrueba.fechaVigencia));
      assert.ok(page.html.includes(datosPrueba.razonSocial));
      assert.ok(page.html.includes(datosPrueba.nit));
    }
    const privacy = fillLegalText(
      readLegalSource("politica-de-privacidad.md"),
      datosPrueba,
    );
    assert.match(privacy, /\| \*\*Apple\*\* \|.*\| PRUEBA-alcanceApple \|/);
    assert.match(privacy, /\| \*\*Wompi\*\* \|.*\| PRUEBA-alcanceWompi \|/);
  });

  it("no deja publicar si falta un solo dato", () => {
    for (const key of Object.keys(datosEmpresa)) {
      assert.throws(
        () => loadLegalPages({ datos: { ...datosPrueba, [key]: " " } }),
        /\[POR COMPLETAR: /,
        key,
      );
    }
  });

  it("SITE_DESCRIPTION coincide con index.html", () => {
    const index = readFileSync(join(root, "index.html"), "utf8");
    assert.ok(index.includes(`content="${SITE_DESCRIPTION}"`));
  });
});

describe("build", () => {
  it("falla con marcadores pendientes y dice dónde llenarlos", async () => {
    await assert.rejects(buildSite(join(tmp, "pendiente"), sinDatos), (error) => {
      assert.match(error.message, /No se puede publicar/);
      assert.match(error.message, /\[POR COMPLETAR: razón social\]/);
      assert.match(error.message, /src\/legal\/datos-empresa\.js/);
      return true;
    });
    assert.equal(existsSync(join(tmp, "pendiente")), false);
  });

  it("la configuración del sitio incluye la protección y separa la vista previa", () => {
    const production = viteConfig({ mode: "production" });
    assert.ok(
      production.plugins.flat().some((plugin) => plugin.name === "conjuno-legal"),
    );
    assert.equal(production.build.outDir, "dist");
    assert.equal(
      viteConfig({ mode: PREVIEW_MODE }).build.outDir,
      "dist-preview",
    );
  });

  it("los datos reales de la empresa están completos", () => {
    assert.doesNotThrow(() => loadLegalPages());
  });

  it("con datos de prueba genera las tres páginas sin marcadores", async () => {
    const dist = join(tmp, "completo");
    await buildSite(dist, datosPrueba);
    writeRoutes(dist, { datos: datosPrueba });
    for (const page of legalPages) {
      const html = readFileSync(join(dist, page.path, "index.html"), "utf8");
      assert.equal(html, readFileSync(join(dist, `${page.path}.html`), "utf8"));
      assert.match(html, /<html lang="es-CO">/);
      assert.ok(html.includes(`<title>${page.title}</title>`));
      assert.ok(html.includes(`content="${page.description}"`));
      assert.ok(html.includes(datosPrueba.fechaVigencia));
      assert.equal(html.match(/<h1>/g).length, 1);
    }
    const output = readTree(dist);
    assert.doesNotMatch(output, /POR COMPLETAR|notas internas/i);
  });

  it("el sitio publicado usa solo los correos de contacto", async () => {
    const dist = join(tmp, "contacto");
    await buildSite(dist, datosEmpresa);
    writeRoutes(dist);
    const output = readTree(dist);
    assert.doesNotMatch(output, /wa\.me|whatsapp|%DEMO_MAILTO%|%SALES_EMAIL%/i);
    assert.deepEqual(
      [...new Set(output.match(/[\w.-]+@conjuno\.com/g))].sort(),
      ["soporte@conjuno.com", "ventas@conjuno.com"],
    );

    const home = readFileSync(join(dist, "index.html"), "utf8");
    assert.ok(home.includes(`<a href="${DEMO_MAILTO}">${SALES_EMAIL}</a>`));

    const emails = Object.fromEntries(
      loadLegalPages().map((page) => [
        page.path,
        [...page.html.matchAll(/href="mailto:([^"]+)"/g)].map((m) => m[1]),
      ]),
    );
    const soporte = "soporte@conjuno.com";
    assert.deepEqual(emails, {
      "/terms": [soporte, soporte, soporte, soporte, "ventas@conjuno.com"],
      "/privacy": [soporte, soporte],
      "/refunds": [soporte, soporte],
    });
  });

  it("el botón de demo abre un correo a ventas con asunto", () => {
    const url = new URL(DEMO_MAILTO);
    assert.equal(url.protocol, "mailto:");
    assert.equal(url.pathname, "ventas@conjuno.com");
    assert.equal(url.searchParams.get("subject"), "Quiero una demo de Conjuno");
    assert.doesNotMatch(DEMO_MAILTO, /[\s+]/);
  });

  it("el teléfono sale solo como dato de la empresa", () => {
    const phones = loadLegalPages().map(
      (page) => page.html.split(datosEmpresa.telefonoAtencion).length - 1,
    );
    assert.deepEqual(phones, [1, 1, 0]);
  });

  it("la vista previa conserva los marcadores", async () => {
    const dist = join(tmp, "vista-previa");
    await buildSite(dist, sinDatos, PREVIEW_MODE);
    writeRoutes(dist, { datos: sinDatos, allowPending: true });
    const html = readFileSync(join(dist, "terms", "index.html"), "utf8");
    assert.ok(html.includes("[POR COMPLETAR: razón social]"));
  });
});
