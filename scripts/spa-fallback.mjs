import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadLegalPages } from "./legal.mjs";

const script = fileURLToPath(import.meta.url);
const root = join(dirname(script), "..");

function replaceOnce(html, pattern, replacement) {
  if (!pattern.test(html)) {
    throw new Error(`index.html no contiene ${pattern}`);
  }
  return html.replace(pattern, () => replacement);
}

function legalDocument(index, page) {
  let html = replaceOnce(
    index,
    /<title>[^<]*<\/title>/,
    `<title>${page.title}</title>`,
  );
  html = replaceOnce(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${page.description}" />`,
  );
  return replaceOnce(
    html,
    /<noscript>[\s\S]*?<\/noscript>/,
    `<noscript><main class="legal-page"><article class="wrap legal">\n${page.html}</article></main></noscript>`,
  );
}

export function writeRoutes(dist, legalOptions) {
  const index = join(dist, "index.html");

  mkdirSync(join(dist, "funcionalidades"), { recursive: true });
  copyFileSync(index, join(dist, "funcionalidades", "index.html"));
  copyFileSync(index, join(dist, "funcionalidades.html"));

  mkdirSync(join(dist, "password", "reset"), { recursive: true });
  copyFileSync(index, join(dist, "password", "reset", "index.html"));
  copyFileSync(index, join(dist, "password", "reset.html"));

  mkdirSync(join(dist, "abrir"), { recursive: true });
  copyFileSync(index, join(dist, "abrir", "index.html"));
  copyFileSync(index, join(dist, "abrir.html"));

  const indexHtml = readFileSync(index, "utf8");
  for (const page of loadLegalPages(legalOptions)) {
    const html = legalDocument(indexHtml, page);
    mkdirSync(join(dist, page.path), { recursive: true });
    writeFileSync(join(dist, page.path, "index.html"), html);
    writeFileSync(join(dist, `${page.path}.html`), html);
  }
}

if (process.argv[1] === script) {
  const preview = process.argv.includes("--legal-preview");
  writeRoutes(join(root, preview ? "dist-preview" : "dist"), {
    allowPending: preview,
  });
}
