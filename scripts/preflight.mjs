// Avisa de lo que falta. Con NEXT_PUBLIC_ALLOW_INDEXING=true (web definitiva) no deja publicar sin lo imprescindible.
import { readFileSync } from "node:fs";
const src = readFileSync(new URL("../src/data/company.ts", import.meta.url), "utf8");
const missing = [];
if (/whatsapp: null/.test(src)) missing.push("número de WhatsApp (company.whatsapp)");
if (/taxId: null/.test(src)) missing.push("NIF para el aviso legal (company.legal.taxId)");
if (!process.env.NEXT_PUBLIC_SITE_URL) missing.push("dominio definitivo (NEXT_PUBLIC_SITE_URL)");
if (missing.length) {
  console.warn(`⚠ Pendiente antes de publicar:\n  - ${missing.join("\n  - ")}`);
  if (process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true") process.exit(1);
}
