import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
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
