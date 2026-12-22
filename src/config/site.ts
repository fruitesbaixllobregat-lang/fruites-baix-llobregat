/**
 * Configuración global del sitio.
 * La URL pública y la indexación se controlan con variables de entorno (ver .env.example).
 */
const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.fruitesdelbaixllobregat.es";

export const SITE_URL = rawUrl.replace(/\/+$/, "");

/** Google solo puede indexar la web con NEXT_PUBLIC_ALLOW_INDEXING=true (dominio definitivo conectado). */
export const IS_INDEXABLE = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";

export const SEARCH_VERIFICATION = {
  google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  bing: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || "",
};
