import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { describe, library } from "./library.ts";

const gs = readFileSync(new URL("../../apps-script/Codigo.gs", import.meta.url), "utf8");
const list = (name: string): string[] => [...new RegExp(`const ${name} = \\[([^\\]]+)\\]`).exec(gs)![1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);

test("el catálogo de la hoja coincide con la biblioteca de la web", () => {
  for (const n of list("CON_FOTO")) assert.ok(describe(n, "es").image, `${n} debería tener foto`);
  for (const n of list("SIN_FOTO")) {
    assert.equal(describe(n, "es").image, undefined, `${n} ya tiene foto: muévelo a CON_FOTO`);
    assert.ok(library.some((e) => e.names.en === describe(n, "en").name), `${n} no se reconoce`);
  }
  assert.equal(list("CON_FOTO").length + list("SIN_FOTO").length, library.length);
});
test("plurales, catalán y variedades", () => {
  const cases: [string, string][] = [["Calçots", "Calçot"], ["carxofes", "Artichoke"], ["taronges", "Orange"], ["Melones", "Melon"], ["judías verdes", "Green bean"], ["mongetes tendres", "Green bean"], ["Calabacines", "Courgette"], ["Limones", "Lemon"], ["ESPINACS", "Spinach"], ["Tomate Raf", "Tomate Raf"], ["Kumquat", "Kumquat"]];
  for (const [w, en] of cases) assert.equal(describe(w, "en").name, en, w);
  assert.equal(describe("Tomate Raf", "en").image, "tomatoes");
});
