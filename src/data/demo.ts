/**
 * Lista de ejemplo para enseñar la web antes de conectar el Google Sheet.
 * Solo sale en direcciones provisionales (*.vercel.app, *.workers.dev, localhost) y con el rótulo «Ejemplo».
 */
export const isTrialHost = (host: string) => host === "localhost" || /\.(vercel\.app|workers\.dev)$/.test(host);

const p = (nombre: string, origen = "", nota = "") => ({ nombre, origen, nota, foto: null });
export const demoProducts = [
  p("Alcachofa", "El Prat"),
  p("Mandarina", "Valencia", "Con hoja"),
  p("Calçots", "Valls", "Manojos de 25"),
  p("Naranja", "Valencia"),
  p("Pimiento", "Almería"),
  p("Berenjena", "Almería"),
  p("Tomate", "Almería"),
  p("Coliflor", "El Prat"),
  p("Patata", "", "Sacos de 25 kg"),
];
