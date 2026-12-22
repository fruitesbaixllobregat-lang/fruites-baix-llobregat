// Prueba la hoja con un Google simulado: instala, marca productos, sube fotos y lee lo que recibiría la web.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";
import { clean } from "../worker/index.js";

function google() {
  const sheets = {}, props = {}, folders = {}, log = { shared: [], moved: null };
  const range = (s, r, c, nr = 1, nc = 1) => {
    const self = new Proxy({}, { get: (_, k) => {
      if (k === "setValues") return (v) => { assert.equal(v.length, nr); v.forEach((row, i) => { assert.equal(row.length, nc); row.forEach((x, j) => { (s.rows[r - 1 + i] ??= [])[c - 1 + j] = x; }); }); return self; };
      if (k === "insertCheckboxes") return () => { for (let i = 0; i < nr; i++) { const row = (s.rows[r - 1 + i] ??= [false, "", "", ""]); row[0] ??= false; } return self; };
      if (k === "uncheck") return () => { for (let i = 0; i < nr; i++) s.rows[r - 1 + i][0] = false; return self; };
      return () => self;
    } });
    return self;
  };
  const sheet = () => { const s = { rows: [] }; return Object.assign(s, { getRange: (...a) => range(s, ...a), setFrozenRows() {}, setColumnWidth() {}, getLastRow: () => s.rows.length, getDataRange: () => ({ getValues: () => s.rows }) }); };
  const book = { getId: () => "libro", getSheetByName: (n) => sheets[n] ?? null, insertSheet: (n) => (sheets[n] = sheet()) };
  const folder = (name) => (folders[name] = { files: [], getId: () => name, createFolder: folder, setSharing: () => log.shared.push(name),
    getFiles() { const l = [...this.files]; return { hasNext: () => l.length > 0, next: () => l.shift() }; } });
  const ctx = vm.createContext({
    SpreadsheetApp: { getActive: () => book },
    PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => props[k] ?? null, setProperty: (k, v) => (props[k] = v) }) },
    DriveApp: { Access: {}, Permission: {}, createFolder: folder, getFolderById: (n) => folders[n], getFileById: () => ({ moveTo: (f) => (log.moved = f.getId()), getLastUpdated: () => new Date("2026-12-22T06:00:00Z") }) },
    ContentService: { MimeType: {}, createTextOutput: (t) => ({ setMimeType: () => t }) },
  });
  vm.runInContext(readFileSync(new URL("./Codigo.gs", import.meta.url), "utf8"), ctx);
  return { ctx, sheets, folders, log };
}
const photo = (name, id, t, type = "image/jpeg") => ({ getName: () => name, getId: () => id, getMimeType: () => type, getLastUpdated: () => new Date(t) });

test("instalación, productos y fotos", () => {
  const g = google();
  g.ctx.instalar();
  g.ctx.instalar(); // repetirla no duplica nada
  assert.deepEqual(Object.keys(g.sheets), ["Productos", "Instrucciones"]);
  assert.equal(g.log.moved, "Web Fruites del Baix Llobregat");
  assert.deepEqual(g.log.shared, ["1. Fotos web"]);
  assert.equal(JSON.parse(g.ctx.doGet()).productos.length, 0);

  const rows = g.sheets.Productos.rows;
  rows.find((r) => r[1] === "Calçots")[0] = true;
  const free = rows.find((r) => r[1] === "");
  free[0] = true; free[1] = "Tomate Raf "; free[3] = 25;
  g.folders["1. Fotos web"].files.push(photo("Calcots.JPG", "fotoantigua1", 1), photo("calçots (1).heic", "fotonueva12", 2), photo("calçots.pdf", "x", 3, "application/pdf"));
  const { productos } = clean(JSON.parse(g.ctx.doGet()));
  assert.deepEqual(productos.map((p) => p.nombre), ["Calçots", "Tomate Raf"]);
  assert.equal(productos[0].foto, "/foto/fotonueva12?v=2");
  assert.equal(productos[1].nota, "25");
});
