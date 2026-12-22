import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import worker, { clean, pickLocale, resetMemo } from "./index.js";

const ctx = { waitUntil() {} };
const env = { PRODUCTOS_URL: "https://sheet.test/exec", ASSETS: { fetch: async () => new Response("estático") } };
const get = (path, headers) => worker.fetch(new Request(`https://web.test${path}`, { headers }), env, ctx);
const ID = "1AbCdEfGhIjKlMnOp";
const sheet = { actualizado: "2026-12-22T06:00:00Z", productos: [{ nombre: "Calçots", foto: { id: ID, v: 5 } }, { nombre: " " }, null] };
let calls;
beforeEach(() => {
  resetMemo();
  calls = [];
  globalThis.fetch = async (u) => {
    calls.push(String(u));
    return String(u).includes("drive.google.com") ? new Response("img", { headers: { "Content-Type": "image/jpeg" } }) : Response.json(sheet);
  };
});

test("idioma según el navegador, con español por defecto", async () => {
  assert.equal(pickLocale("ca-ES,ca;q=0.9"), "ca");
  assert.equal(pickLocale("de-DE,en;q=0.5"), "en");
  assert.equal(pickLocale(null), "es");
  assert.equal((await get("/", { Cookie: "NEXT_LOCALE=fr" })).headers.get("Location"), "/fr");
});
test("limpia filas vacías y fotos no válidas", () => {
  const { productos } = clean(sheet);
  assert.equal(productos.length, 1);
  assert.equal(productos[0].foto, `/foto/${ID}?v=5`);
  assert.equal(clean({ productos: [{ nombre: "X", foto: { id: "../etc" } }] }).productos[0].foto, null);
});
test("solo sirve fotos de la lista", async () => {
  assert.equal((await get(`/foto/${ID}?v=5`)).status, 200);
  assert.equal((await get("/foto/otroarchivodedrive")).status, 404);
  assert.equal(calls.filter((c) => c.includes("drive")).length, 1);
});
test("si Google falla: 502 sin datos previos", async () => {
  globalThis.fetch = async () => new Response("<html>", { status: 500 });
  assert.equal((await get("/api/productos")).status, 502);
});
