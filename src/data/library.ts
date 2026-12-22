import type { Locale } from "@/i18n/routing";
import type { ImageId } from "./images";

/**
 * Biblioteca de productos: reconoce lo que se escribe en el Google Sheet (en castellano o catalán),
 * lo traduce a los 5 idiomas y le pone foto.
 *
 * Para dar foto a un producto: añade la imagen en images.ts y pon aquí su id.
 * Un producto que no esté en la lista también se publica, tal como se haya escrito.
 */
type Entry = { names: Record<Locale, string>; aliases?: string[]; image?: ImageId };
const e = (es: string, ca: string, fr: string, en: string, pl: string, it: string, image?: ImageId, aliases?: string[]): Entry => ({
  names: { es, ca, fr, en, pl, it },
  image,
  aliases,
});

export const library: Entry[] = [
  e("Alcachofa", "Carxofa", "Artichaut", "Artichoke", "Karczoch", "Carciofo", "artichokes"),
  e("Alcachofa del Prat", "Carxofa del Prat", "Artichaut du Prat", "Prat artichoke", "Karczoch z El Prat", "Carciofo del Prat", "artichokes"),
  e("Mandarina", "Mandarina", "Mandarine", "Mandarin", "Mandarynka", "Mandarino", "mandarins"),
  e("Clementina", "Clementina", "Clémentine", "Clementine", "Klementynka", "Clementina", "mandarins"),
  e("Naranja", "Taronja", "Orange", "Orange", "Pomarańcza", "Arancia", "citrusPile", ["taronges"]),
  e("Limón", "Llimona", "Citron", "Lemon", "Cytryna", "Limone"),
  e("Pomelo", "Aranja", "Pamplemousse", "Grapefruit", "Grejpfrut", "Pompelmo"),
  e("Melón", "Meló", "Melon", "Melon", "Melon", "Melone", "melon"),
  e("Sandía", "Síndria", "Pastèque", "Watermelon", "Arbuz", "Anguria", "watermelon"),
  e("Berenjena", "Albergínia", "Aubergine", "Aubergine", "Bakłażan", "Melanzana", "eggplant"),
  e("Pimiento", "Pebrot", "Poivron", "Pepper", "Papryka", "Peperone", "peppers"),
  e("Calabacín", "Carbassó", "Courgette", "Courgette", "Cukinia", "Zucchina", undefined, ["carbassons"]),
  e("Calabaza", "Carbassa", "Courge", "Pumpkin", "Dynia", "Zucca"),
  e("Tomate", "Tomàquet", "Tomate", "Tomato", "Pomidor", "Pomodoro", "tomatoes"),
  e("Patata", "Patata", "Pomme de terre", "Potato", "Ziemniak", "Patata", "potatoCrates"),
  e("Boniato", "Moniato", "Patate douce", "Sweet potato", "Batat", "Patata dolce"),
  e("Zanahoria", "Pastanaga", "Carotte", "Carrot", "Marchew", "Carota", "carrotCrate", ["pastanagues"]),
  e("Cebolla", "Ceba", "Oignon", "Onion", "Cebula", "Cipolla"),
  e("Calçot", "Calçot", "Calçot", "Calçot", "Calçot", "Calçot"),
  e("Puerro", "Porro", "Poireau", "Leek", "Por", "Porro"),
  e("Ajo", "All", "Ail", "Garlic", "Czosnek", "Aglio"),
  e("Lechuga", "Enciam", "Laitue", "Lettuce", "Sałata", "Lattuga"),
  e("Escarola", "Escarola", "Scarole", "Endive", "Endywia", "Scarola"),
  e("Espinaca", "Espinac", "Épinard", "Spinach", "Szpinak", "Spinacio"),
  e("Acelga", "Bleda", "Blette", "Chard", "Boćwina", "Bietola"),
  e("Col", "Col", "Chou", "Cabbage", "Kapusta", "Cavolo", undefined, ["repollo"]),
  e("Coliflor", "Coliflor", "Chou-fleur", "Cauliflower", "Kalafior", "Cavolfiore"),
  e("Brócoli", "Bròquil", "Brocoli", "Broccoli", "Brokuł", "Broccolo", undefined, ["brocoli", "brecol"]),
  e("Judía verde", "Mongeta tendra", "Haricot vert", "Green bean", "Fasolka szparagowa", "Fagiolino", undefined, ["judia", "mongeta"]),
  e("Guisante", "Pèsol", "Petit pois", "Pea", "Groszek", "Pisello"),
  e("Haba", "Fava", "Fève", "Broad bean", "Bób", "Fava"),
  e("Pepino", "Cogombre", "Concombre", "Cucumber", "Ogórek", "Cetriolo"),
  e("Apio", "Api", "Céleri", "Celery", "Seler naciowy", "Sedano"),
  e("Espárrago", "Espàrrec", "Asperge", "Asparagus", "Szparag", "Asparago"),
  e("Seta", "Bolet", "Champignon", "Mushroom", "Grzyb", "Fungo"),
  e("Champiñón", "Xampinyó", "Champignon de Paris", "Button mushroom", "Pieczarka", "Champignon"),
  e("Manzana", "Poma", "Pomme", "Apple", "Jabłko", "Mela"),
  e("Pera", "Pera", "Poire", "Pear", "Gruszka", "Pera"),
  e("Uva", "Raïm", "Raisin", "Grape", "Winogrono", "Uva"),
  e("Plátano", "Plàtan", "Banane", "Banana", "Banan", "Banana", undefined, ["banana"]),
  e("Fresa", "Maduixa", "Fraise", "Strawberry", "Truskawka", "Fragola", undefined, ["freson", "maduixot"]),
  e("Cereza", "Cirera", "Cerise", "Cherry", "Czereśnia", "Ciliegia"),
  e("Melocotón", "Préssec", "Pêche", "Peach", "Brzoskwinia", "Pesca", "peachTree"),
  e("Nectarina", "Nectarina", "Nectarine", "Nectarine", "Nektarynka", "Nettarina"),
  e("Albaricoque", "Albercoc", "Abricot", "Apricot", "Morela", "Albicocca"),
  e("Ciruela", "Pruna", "Prune", "Plum", "Śliwka", "Susina"),
  e("Higo", "Figa", "Figue", "Fig", "Figa", "Fico", undefined, ["figues"]),
  e("Granada", "Magrana", "Grenade", "Pomegranate", "Granat", "Melagrana"),
  e("Caqui", "Caqui", "Kaki", "Persimmon", "Kaki", "Cachi"),
  e("Níspero", "Nespra", "Nèfle du Japon", "Loquat", "Nieśplik japoński", "Nespola"),
  e("Kiwi", "Kiwi", "Kiwi", "Kiwi", "Kiwi", "Kiwi"),
  e("Aguacate", "Alvocat", "Avocat", "Avocado", "Awokado", "Avocado"),
  e("Mango", "Mango", "Mangue", "Mango", "Mango", "Mango"),
  e("Piña", "Pinya", "Ananas", "Pineapple", "Ananas", "Ananas"),
];

/** Minúsculas, sin acentos y en singular aproximado: «Calçots» → «calcot», «Melones» → «melon». */
const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .map(singular)
    .join(" ");

function singular(w: string) {
  if (w.length < 4) return w;
  // La «e» final pasa a «a» para que encajen los plurales catalanes: «carxofes» → «carxofa»
  return w.replace(/(on|or|in|ol)es$/, "$1").replace(/s$/, "").replace(/e$/, "a");
}

const index = new Map<string, Entry>();
for (const entry of library) {
  for (const n of [entry.names.es, entry.names.ca, ...(entry.aliases ?? [])]) if (!index.has(norm(n))) index.set(norm(n), entry);
}

/**
 * Nombre exacto → traducido y con foto. Con apellido («Tomate Raf») → se respeta lo escrito, con la foto de la familia.
 */
export function describe(written: string, locale: Locale): { name: string; image?: ImageId } {
  const key = norm(written);
  const exact = index.get(key);
  if (exact) return { name: locale === "es" ? written : exact.names[locale], image: exact.image };
  const words = key.split(" ");
  for (let n = words.length - 1; n > 0; n--) {
    const family = index.get(words.slice(0, n).join(" "));
    if (family) return { name: written, image: family.image };
  }
  return { name: written };
}
