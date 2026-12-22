// Genera las versiones reducidas de public/images → public/_img (no se suben al repositorio).
import { existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const WIDTHS = [384, 640, 1080, 1600, 2400]; // igual que next.config.ts
const root = fileURLToPath(new URL("../public/", import.meta.url));
const src = join(root, "images");
let made = 0;
for (const f of readdirSync(src, { recursive: true }).map(String).filter((x) => x.endsWith(".webp"))) {
  const from = join(src, f);
  for (const w of WIDTHS) {
    const to = join(root, "_img", relative(src, from).replace(/\.webp$/, `-${w}.webp`));
    if (existsSync(to) && statSync(to).mtimeMs > statSync(from).mtimeMs) continue;
    mkdirSync(dirname(to), { recursive: true });
    await sharp(from).resize({ width: w, withoutEnlargement: true }).webp({ quality: 74 }).toFile(to);
    made++;
  }
}
console.log(`✔ Imágenes listas (${made} nuevas)`);
