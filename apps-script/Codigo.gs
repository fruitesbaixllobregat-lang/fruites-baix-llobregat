/**
 * Productos del día → web de Fruites del Baix Llobregat
 *
 * INSTALACIÓN (una sola vez, con la cuenta de Google de la empresa):
 *  1. Google Sheet vacío → Extensiones → Apps Script → pega este archivo y guarda.
 *  2. Ejecuta «instalar» y acepta los permisos. Crea la hoja, el catálogo y las carpetas.
 *  3. Implementar → Nueva implementación → Aplicación web
 *       Ejecutar como: Yo   ·   Quién tiene acceso: Cualquier usuario
 *  4. Copia la dirección que termina en /exec y ponla en Cloudflare como PRODUCTOS_URL.
 */
const HOJA = "Productos";
const COLUMNAS = ["Disponible", "Producto", "Origen", "Nota"];
const CARPETA_RAIZ = "Web Fruites del Baix Llobregat";
const CARPETA_FOTOS = "1. Fotos web";
const OTRAS_CARPETAS = ["2. Logo", "3. Datos de la empresa"];

// Los que ya tienen foto en la web
const CON_FOTO = ["Alcachofa del Prat", "Alcachofa", "Mandarina", "Clementina", "Naranja", "Melón", "Sandía",
  "Berenjena", "Pimiento", "Tomate", "Patata", "Zanahoria", "Melocotón"];
const SIN_FOTO = ["Acelga", "Aguacate", "Ajo", "Albaricoque", "Apio", "Boniato", "Brócoli", "Calabacín", "Calabaza",
  "Calçots", "Caqui", "Cebolla", "Cereza", "Champiñón", "Ciruela", "Col", "Coliflor", "Escarola", "Espárrago",
  "Espinaca", "Fresa", "Granada", "Guisante", "Haba", "Higo", "Judía verde", "Kiwi", "Lechuga", "Limón", "Mango",
  "Manzana", "Nectarina", "Níspero", "Pepino", "Pera", "Piña", "Plátano", "Pomelo", "Puerro", "Seta", "Uva"];

const INSTRUCCIONES = [
  ["Cómo publicar los productos del día"],
  ["1. En la hoja «Productos», marca la casilla de lo que hay hoy y desmarca lo que no."],
  ["2. Si quieres, rellena Origen y Nota. Son opcionales. No pongas precios: la web dice «Consultar precio»."],
  ["3. ¿No está en la lista? Escríbelo en la primera fila vacía y marca la casilla."],
  ["4. En uno o dos minutos sale en la web. No hay que guardar nada."],
  [""],
  ["Fotos"],
  ["· Menú Web → Abrir carpeta de fotos. Sube la foto con el mismo nombre que el producto: calçots.jpg"],
  ["· Para cambiarla, sube otra con el mismo nombre. Si la borras, vuelve la foto de siempre."],
  ["· Luz natural, desde arriba, sobre una caja y sin flash."],
  ["· Todo lo que haya en esa carpeta lo puede ver cualquiera que tenga el enlace. Solo fotos de producto."],
  [""],
  ["Lo que no hay que tocar"],
  ["· El nombre de la hoja «Productos», su primera fila y el nombre de las carpetas."],
];

function instalar() {
  const libro = SpreadsheetApp.getActive();
  prepararHojas_(libro);
  prepararCarpetas_(libro);
}

function prepararHojas_(libro) {
  if (!libro.getSheetByName(HOJA)) {
    const hoja = libro.insertSheet(HOJA, 0);
    const filas = CON_FOTO.concat(SIN_FOTO).map((nombre) => [false, nombre, "", ""]);
    hoja.getRange(1, 1, 1, COLUMNAS.length).setValues([COLUMNAS])
      .setFontWeight("bold").setBackground("#193d30").setFontColor("#f3efe5");
    hoja.getRange(2, 1, filas.length, COLUMNAS.length).setValues(filas);
    hoja.getRange(2, 1, filas.length + 40, 1).insertCheckboxes();
    hoja.getRange(1, 1, filas.length + 41, COLUMNAS.length).setFontSize(12).setVerticalAlignment("middle");
    hoja.setFrozenRows(1);
    [110, 220, 180, 280].forEach((ancho, i) => hoja.setColumnWidth(i + 1, ancho));
  }
  if (!libro.getSheetByName("Instrucciones")) {
    const ayuda = libro.insertSheet("Instrucciones", 1);
    ayuda.getRange(1, 1, INSTRUCCIONES.length, 1).setValues(INSTRUCCIONES).setWrap(true).setFontSize(12);
    ayuda.setColumnWidth(1, 720);
    [1, 7, 13].forEach((fila) => ayuda.getRange(fila, 1).setFontWeight("bold").setFontSize(15));
  }
}

function prepararCarpetas_(libro) {
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty("CARPETA_ID")) return;
  const raiz = DriveApp.createFolder(CARPETA_RAIZ);
  const fotos = raiz.createFolder(CARPETA_FOTOS);
  OTRAS_CARPETAS.forEach((nombre) => raiz.createFolder(nombre));
  props.setProperty("CARPETA_ID", fotos.getId());
  DriveApp.getFileById(libro.getId()).moveTo(raiz);
  // Solo la carpeta de fotos es visible con enlace: la web necesita leerlas
  fotos.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
}

function onOpen() {
  SpreadsheetApp.getUi().createMenu("Web")
    .addItem("Abrir carpeta de fotos", "abrirCarpeta")
    .addItem("Ver qué productos no tienen foto", "revisarFotos")
    .addSeparator()
    .addItem("Desmarcar todo (empezar el día)", "desmarcarTodo")
    .addToUi();
}

function abrirCarpeta() {
  const id = PropertiesService.getScriptProperties().getProperty("CARPETA_ID");
  const html = `<p style="font:16px sans-serif"><a target="_blank" href="https://drive.google.com/drive/folders/${id}">Abrir «${CARPETA_FOTOS}»</a></p>
    <p style="font:14px sans-serif">Pon a la foto el mismo nombre que el producto. Ejemplo: calçots.jpg</p>`;
  SpreadsheetApp.getUi().showModalDialog(HtmlService.createHtmlOutput(html).setWidth(360).setHeight(130), "Fotos");
}

function revisarFotos() {
  const archivo = CON_FOTO.map(clave);
  const faltan = leerProductos_().filter((p) => !p.foto && archivo.indexOf(clave(p.nombre)) < 0).map((p) => "· " + p.nombre);
  SpreadsheetApp.getUi().alert(faltan.length
    ? "Marcados hoy y sin foto (saldrán con su inicial):\n\n" + faltan.join("\n")
    : "Todos los productos marcados tienen foto.");
}

function desmarcarTodo() {
  const ui = SpreadsheetApp.getUi();
  if (ui.alert("¿Desmarcar todos los productos?", "La web dejará de mostrarlos hasta que marques los de hoy.", ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  const hoja = SpreadsheetApp.getActive().getSheetByName(HOJA);
  if (hoja.getLastRow() > 1) hoja.getRange(2, 1, hoja.getLastRow() - 1, 1).uncheck();
}

/** «Calçots (2).JPG» y «calcots» se consideran iguales. */
function clave(s) {
  return String(s).toLowerCase()
    .replace(/\.(jpe?g|png|webp|heic|heif)$/, "")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/\s*\(\d+\)\s*$/, "").replace(/[^a-z0-9]+/g, " ").trim();
}

function leerFotos_() {
  const fotos = {};
  const id = PropertiesService.getScriptProperties().getProperty("CARPETA_ID");
  if (!id) return fotos;
  const archivos = DriveApp.getFolderById(id).getFiles();
  while (archivos.hasNext()) {
    const f = archivos.next();
    if (f.getMimeType().indexOf("image/") !== 0) continue;
    const k = clave(f.getName());
    const v = f.getLastUpdated().getTime();
    if (!fotos[k] || fotos[k].v < v) fotos[k] = { id: f.getId(), v: v }; // si hay dos, la más nueva
  }
  return fotos;
}

function leerProductos_() {
  const fotos = leerFotos_();
  return SpreadsheetApp.getActive().getSheetByName(HOJA).getDataRange().getValues().slice(1)
    .filter((f) => f[0] === true && String(f[1]).trim())
    .map((f) => ({ nombre: String(f[1]).trim(), origen: String(f[2]), nota: String(f[3]), foto: fotos[clave(f[1])] || null }));
}

function doGet() {
  const libro = SpreadsheetApp.getActive();
  const datos = {
    actualizado: DriveApp.getFileById(libro.getId()).getLastUpdated().toISOString(),
    productos: leerProductos_(),
  };
  return ContentService.createTextOutput(JSON.stringify(datos)).setMimeType(ContentService.MimeType.JSON);
}
