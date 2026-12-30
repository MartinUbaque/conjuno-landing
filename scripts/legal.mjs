import { readFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { Marked, Renderer } from "marked";
import { datosEmpresa } from "../src/legal/datos-empresa.js";
import { legalPages } from "../src/legal/pages.js";

export const PREVIEW_MODE = "legal-preview";

const legalDir = join(
  dirname(fileURLToPath(import.meta.url)),
  "..",
  "src",
  "legal",
);

// Los documentos nombran el mismo dato de varias formas. "país o alcance" se
// repite para dos proveedores, así que se distingue por la fila de la tabla.
const marcadores = [
  { dato: "fechaVigencia", etiquetas: ["fecha"] },
  { dato: "razonSocial", etiquetas: ["razón social"] },
  { dato: "nit", etiquetas: ["NIT"] },
  {
    dato: "domicilio",
    etiquetas: [
      "domicilio y dirección de notificación",
      "domicilio y dirección",
      "domicilio",
    ],
  },
  { dato: "telefonoAtencion", etiquetas: ["teléfono de atención"] },
  {
    dato: "correoSoporte",
    etiquetas: [
      "correo de contacto",
      "correo de contacto de Conjuno",
      "correo de datos personales",
    ],
  },
  { dato: "correoVentas", etiquetas: ["correo de ventas"] },
  { dato: "areaDatosPersonales", etiquetas: ["persona o área"] },
  {
    dato: "alcanceApple",
    etiquetas: ["país o alcance"],
    fila: "| **Apple** |",
  },
  {
    dato: "alcanceWompi",
    etiquetas: ["país o alcance"],
    fila: "| **Wompi** |",
  },
];

export function fillLegalText(markdown, datos = datosEmpresa) {
  return markdown
    .split("\n")
    .map((line) =>
      line.replace(/\[POR COMPLETAR: ([^\]]+)\]/g, (marcador, etiqueta) => {
        const entrada = marcadores.find(
          (item) =>
            item.etiquetas.includes(etiqueta) &&
            (!item.fila || line.startsWith(item.fila)),
        );
        return datos[entrada?.dato]?.trim() || marcador;
      }),
    )
    .join("\n");
}

const marked = new Marked({
  renderer: {
    table(token) {
      const label = token.header.map((cell) => cell.text).join(", ");
      const table = Renderer.prototype.table
        .call(this, token)
        .replaceAll("<th>", '<th scope="col">');
      return `<div class="legal-table" role="region" aria-label="Tabla: ${label}" tabindex="0">${table}</div>\n`;
    },
  },
});

export function renderLegalHtml(markdown) {
  return marked
    .parse(markdown)
    .replaceAll(
      '<a href="https://',
      '<a target="_blank" rel="noopener noreferrer" href="https://',
    );
}

export function readLegalSource(file) {
  return readFileSync(join(legalDir, file), "utf8");
}

export function loadLegalPages({
  datos = datosEmpresa,
  allowPending = false,
} = {}) {
  const pending = [];
  const pages = legalPages.map((page) => {
    const source = readLegalSource(page.file);
    if (/<!--|NOTAS INTERNAS/i.test(source)) {
      throw new Error(
        `src/legal/${page.file} trae comentarios o notas internas. Copia solo el texto público.`,
      );
    }
    const text = fillLegalText(source, datos);
    text.split("\n").forEach((line, index) => {
      for (const [marcador] of line.matchAll(/\[\s*POR COMPLETAR[^\]]*\]?/gi)) {
        pending.push(`  src/legal/${page.file}:${index + 1}  ${marcador}`);
      }
    });
    return { ...page, html: renderLegalHtml(text) };
  });

  if (pending.length > 0 && !allowPending) {
    throw new Error(
      [
        "No se puede publicar: los textos legales tienen datos por completar.",
        ...pending,
        "Llénalos en src/legal/datos-empresa.js.",
        "Para una vista previa local con los marcadores: npm run build:preview",
      ].join("\n"),
    );
  }
  return pages;
}

export function legalPlugin({ datos = datosEmpresa } = {}) {
  let allowPending = false;
  return {
    name: "conjuno-legal",
    enforce: "pre",
    configResolved(config) {
      allowPending =
        config.command === "serve" || config.mode === PREVIEW_MODE;
    },
    buildStart() {
      loadLegalPages({ datos, allowPending });
    },
    transform(_code, id) {
      const page = legalPages.find((item) => item.file === basename(id));
      if (!page) return null;
      const { html } = loadLegalPages({ datos, allowPending }).find(
        (item) => item.file === page.file,
      );
      return {
        code: `export default ${JSON.stringify(html)};`,
        map: null,
        moduleType: "js",
      };
    },
  };
}
