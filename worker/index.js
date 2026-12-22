/**
 * Lo único que no es estático:
 *   /               → redirige al idioma del visitante
 *   /api/productos  → productos del día, leídos del Google Sheet (vía Apps Script)
 *   /foto/<id>      → foto de la carpeta de Drive, redimensionada
 *
 * Variable en Cloudflare: PRODUCTOS_URL = dirección /exec del Apps Script.
 */
const LOCALES = ["es", "ca", "fr", "en", "pl", "it"];
const FRESH_MS = 60_000;
let memo = null; // { at, data } — última lectura buena de esta instancia
export const resetMemo = () => void (memo = null);

export function pickLocale(header) {
  for (const part of (header || "").split(",")) {
    const lang = part.trim().slice(0, 2).toLowerCase();
    if (LOCALES.includes(lang)) return lang;
  }
  return "es";
}

const text = (v, max) => (typeof v === "string" || typeof v === "number" ? String(v).trim().slice(0, max) : "");

/** Solo deja pasar los campos esperados; una fila rara nunca rompe la web. */
export function clean(raw) {
  if (!raw || !Array.isArray(raw.productos)) throw new Error("respuesta no válida");
  return {
    actualizado: Number.isNaN(Date.parse(raw.actualizado)) ? null : raw.actualizado,
    productos: raw.productos
      .slice(0, 200)
      .map((p) => ({
        nombre: text(p?.nombre, 60),
        origen: text(p?.origen, 60),
        nota: text(p?.nota, 90),
        foto: /^[\w-]{10,100}$/.test(p?.foto?.id ?? "") ? `/foto/${p.foto.id}?v=${Number(p.foto.v) || 0}` : null,
      }))
      .filter((p) => p.nombre),
  };
}

async function loadProducts(env) {
  if (memo && Date.now() - memo.at < FRESH_MS) return memo.data;
  try {
    const res = await fetch(env.PRODUCTOS_URL, { signal: AbortSignal.timeout(12_000) });
    if (!res.ok) throw new Error(`Sheet: HTTP ${res.status}`);
    memo = { at: Date.now(), data: clean(await res.json()) };
  } catch (e) {
    if (!memo) throw e; // si Google falla, se mantiene la última lectura buena
    console.error("productos", e);
  }
  return memo.data;
}

async function cached(request, ctx, produce) {
  const cache = globalThis.caches?.default;
  const hit = await cache?.match(request);
  if (hit) return hit;
  const res = await produce();
  if (cache && res.ok) ctx.waitUntil(cache.put(request, res.clone()));
  return res;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (request.method !== "GET" && request.method !== "HEAD") return new Response(null, { status: 405 });

    if (url.pathname === "/") {
      const cookie = /(?:^|;\s*)NEXT_LOCALE=(\w\w)/.exec(request.headers.get("Cookie") || "")?.[1];
      const locale = LOCALES.includes(cookie) ? cookie : pickLocale(request.headers.get("Accept-Language"));
      return new Response(null, {
        status: 302,
        headers: { Location: `/${locale}${url.search}`, Vary: "Accept-Language, Cookie", "Cache-Control": "private, no-store" },
      });
    }

    if (url.pathname === "/api/productos") {
      if (!env.PRODUCTOS_URL) return Response.json({ actualizado: null, productos: [] });
      try {
        return await cached(new Request(url.origin + url.pathname), ctx, async () =>
          Response.json(await loadProducts(env), { headers: { "Cache-Control": "public, max-age=60" } }),
        );
      } catch (e) {
        console.error("productos", e);
        return Response.json({ error: "no disponible" }, { status: 502, headers: { "Cache-Control": "no-store" } });
      }
    }

    const id = /^\/foto\/([\w-]{10,100})$/.exec(url.pathname)?.[1];
    if (id && env.PRODUCTOS_URL) {
      try {
        // Solo se sirven fotos que estén en la lista actual: no es un proxy abierto de Drive
        const { productos } = await loadProducts(env);
        const own = productos.find((p) => p.foto?.startsWith(`/foto/${id}?`));
        if (!own) return new Response("No encontrada", { status: 404 });
        return await cached(new Request(url.origin + own.foto), ctx, async () => {
          const res = await fetch(`https://drive.google.com/thumbnail?id=${id}&sz=w1000`);
          const type = res.headers.get("Content-Type") || "";
          if (!res.ok || !type.startsWith("image/")) return new Response("No disponible", { status: 502 });
          return new Response(res.body, { headers: { "Content-Type": type, "Cache-Control": "public, max-age=86400" } });
        });
      } catch {
        return new Response("No disponible", { status: 502 });
      }
    }
    return env.ASSETS.fetch(request);
  },
};
