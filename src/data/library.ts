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
const e = (es: string, ca: string, fr: string, en: string, pl: string, image?: ImageId, aliases?: string[]): Entry => ({
  names: { es, ca, fr, en, pl },
  image,
  aliases,
});

export const library: Entry[] = [
  e("Alcachofa", "Carxofa", "Artichaut", "Artichoke", "Karczoch", "artichokes"),
  e("Alcachofa del Prat", "Carxofa del Prat", "Artichaut du Prat", "Prat artichoke", "Karczoch z El Prat", "artichokes"),
  e("Mandarina", "Mandarina", "Mandarine", "Mandarin", "Mandarynka", "mandarins"),
  e("Clementina", "Clementina", "Clémentine", "Clementine", "Klementynka", "mandarins"),
  e("Naranja", "Taronja", "Orange", "Orange", "Pomarańcza", "citrusPile", ["taronges"]),
  e("Limón", "Llimona", "Citron", "Lemon", "Cytryna"),
  e("Pomelo", "Aranja", "Pamplemousse", "Grapefruit", "Grejpfrut"),
  e("Melón", "Meló", "Melon", "Melon", "Melon", "melon"),
  e("Sandía", "Síndria", "Pastèque", "Watermelon", "Arbuz", "watermelon"),
  e("Berenjena", "Albergínia", "Aubergine", "Aubergine", "Bakłażan", "eggplant"),
  e("Pimiento", "Pebrot", "Poivron", "Pepper", "Papryka", "peppers"),
  e("Calabacín", "Carbassó", "Courgette", "Courgette", "Cukinia", undefined, ["carbassons"]),
  e("Calabaza", "Carbassa", "Courge", "Pumpkin", "Dynia"),
  e("Tomate", "Tomàquet", "Tomate", "Tomato", "Pomidor", "tomatoes"),
  e("Patata", "Patata", "Pomme de terre", "Potato", "Ziemniak", "potatoCrates"),
  e("Boniato", "Moniato", "Patate douce", "Sweet potato", "Batat"),
  e("Zanahoria", "Pastanaga", "Carotte", "Carrot", "Marchew", "carrotCrate", ["pastanagues"]),
  e("Cebolla", "Ceba", "Oignon", "Onion", "Cebula"),
  e("Calçot", "Calçot", "Calçot", "Calçot", "Calçot"),
  e("Puerro", "Porro", "Poireau", "Leek", "Por"),
  e("Ajo", "All", "Ail", "Garlic", "Czosnek"),
  e("Lechuga", "Enciam", "Laitue", "Lettuce", "Sałata"),
  e("Escarola", "Escarola", "Scarole", "Endive", "Endywia"),
  e("Espinaca", "Espinac", "Épinard", "Spinach", "Szpinak"),
  e("Acelga", "Bleda", "Blette", "Chard", "Boćwina"),
  e("Col", "Col", "Chou", "Cabbage", "Kapusta", undefined, ["repollo"]),
  e("Coliflor", "Coliflor", "Chou-fleur", "Cauliflower", "Kalafior"),
  e("Brócoli", "Bròquil", "Brocoli", "Broccoli", "Brokuł", undefined, ["brocoli", "brecol"]),
  e("Judía verde", "Mongeta tendra", "Haricot vert", "Green bean", "Fasolka szparagowa", undefined, ["judia", "mongeta"]),
  e("Guisante", "Pèsol", "Petit pois", "Pea", "Groszek"),
  e("Haba", "Fava", "Fève", "Broad bean", "Bób"),
  e("Pepino", "Cogombre", "Concombre", "Cucumber", "Ogórek"),
  e("Apio", "Api", "Céleri", "Celery", "Seler naciowy"),
  e("Espárrago", "Espàrrec", "Asperge", "Asparagus", "Szparag"),
  e("Seta", "Bolet", "Champignon", "Mushroom", "Grzyb"),
  e("Champiñón", "Xampinyó", "Champignon de Paris", "Button mushroom", "Pieczarka"),
  e("Manzana", "Poma", "Pomme", "Apple", "Jabłko"),
  e("Pera", "Pera", "Poire", "Pear", "Gruszka"),
  e("Uva", "Raïm", "Raisin", "Grape", "Winogrono"),
  e("Plátano", "Plàtan", "Banane", "Banana", "Banan", undefined, ["banana"]),
  e("Fresa", "Maduixa", "Fraise", "Strawberry", "Truskawka", undefined, ["freson", "maduixot"]),
  e("Cereza", "Cirera", "Cerise", "Cherry", "Czereśnia"),
  e("Melocotón", "Préssec", "Pêche", "Peach", "Brzoskwinia", "peachTree"),
  e("Nectarina", "Nectarina", "Nectarine", "Nectarine", "Nektarynka"),
  e("Albaricoque", "Albercoc", "Abricot", "Apricot", "Morela"),
  e("Ciruela", "Pruna", "Prune", "Plum", "Śliwka"),
  e("Higo", "Figa", "Figue", "Fig", "Figa", undefined, ["figues"]),
  e("Granada", "Magrana", "Grenade", "Pomegranate", "Granat"),
  e("Caqui", "Caqui", "Kaki", "Persimmon", "Kaki"),
  e("Níspero", "Nespra", "Nèfle du Japon", "Loquat", "Nieśplik japoński"),
  e("Kiwi", "Kiwi", "Kiwi", "Kiwi", "Kiwi"),
  e("Aguacate", "Alvocat", "Avocat", "Avocado", "Awokado"),
  e("Mango", "Mango", "Mangue", "Mango", "Mango"),
  e("Piña", "Pinya", "Ananas", "Pineapple", "Ananas"),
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
