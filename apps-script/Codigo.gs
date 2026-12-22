/**
 * Productos del día → web de Fruites del Baix Llobregat
 *
 * INSTALACIÓN (una sola vez, con la cuenta de Google de la empresa):
 *  1. Crea un Google Sheet vacío → Extensiones → Apps Script → pega este archivo y guarda.
 *  2. Ejecuta la función «instalar» y acepta los permisos. Crea la hoja y la carpeta de fotos.
 *  3. Implementar → Nueva implementación → Aplicación web
 *       Ejecutar como: Yo   ·   Quién tiene acceso: Cualquier usuario
 *  4. Copia la dirección que termina en /exec y ponla en Cloudflare como PRODUCTOS_URL.
 */
const HOJA = "Productos";
const CARPETA = "Fotos web";
const COLUMNAS = ["Producto", "Origen", "Nota", "Disponible"];
const EJEMPLOS = [
  ["Calçots", "Valls", "Manojos de 25", true],
  ["Alcachofa", "El Prat", "", true],
  ["Mandarina", "Valencia", "Con hoja", true],
  ["Melón", "", "", false],
];

function instalar() {
  const libro = SpreadsheetApp.getActive();
  const hoja = libro.getSheetByName(HOJA) || libro.insertSheet(HOJA, 0);
  if (hoja.getLastRow() === 0) {
    hoja.getRange(1, 1, 1, COLUMNAS.length).setValues([COLUMNAS])
      .setFontWeight("bold").setBackground("#193d30").setFontColor("#f3efe5");
    hoja.getRange(2, 1, EJEMPLOS.length, COLUMNAS.length).setValues(EJEMPLOS);
    hoja.getRange(2, 4, 200, 1).insertCheckboxes();
    hoja.setFrozenRows(1);
    [220, 180, 260, 110].forEach((ancho, i) => hoja.setColumnWidth(i + 1, ancho));
  }
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty("CARPETA_ID")) {
    const carpeta = DriveApp.createFolder(CARPETA);
    // La web necesita poder leer las fotos (solo lectura, con enlace)
    carpeta.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    props.setProperty("CARPETA_ID", carpeta.getId());
  }
}

function onOpen() {
  SpreadsheetApp.getUi().createMenu("Web").addItem("Abrir carpeta de fotos", "abrirCarpeta").addToUi();
}

function abrirCarpeta() {
  const id = PropertiesService.getScriptProperties().getProperty("CARPETA_ID");
  const html = `<p style="font:16px sans-serif"><a target="_blank" href="https://drive.google.com/drive/folders/${id}">Abrir «${CARPETA}»</a></p>
    <p style="font:14px sans-serif">Pon a la foto el mismo nombre que el producto. Ejemplo: calçots.jpg</p>`;
  SpreadsheetApp.getUi().showModalDialog(HtmlService.createHtmlOutput(html).setWidth(360).setHeight(130), "Fotos");
}

/** «Calçots (2).JPG» y «calcots» se consideran iguales. */
function clave(s) {
  return String(s).toLowerCase()
    .replace(/\.(jpe?g|png|webp|heic|heif)$/, "")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/\s*\(\d+\)\s*$/, "").replace(/[^a-z0-9]+/g, " ").trim();
}

function leerFotos() {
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

function doGet() {
  const libro = SpreadsheetApp.getActive();
  const filas = libro.getSheetByName(HOJA).getDataRange().getDisplayValues();
  const fotos = leerFotos();
  const productos = filas.slice(1)
    .filter((f) => f[0].trim() && /^(true|verdadero|si|sí|x)$/i.test(f[3].trim()))
    .map((f) => ({ nombre: f[0], origen: f[1], nota: f[2], foto: fotos[clave(f[0])] || null }));
  const datos = { actualizado: DriveApp.getFileById(libro.getId()).getLastUpdated().toISOString(), productos: productos };
  return ContentService.createTextOutput(JSON.stringify(datos)).setMimeType(ContentService.MimeType.JSON);
}
