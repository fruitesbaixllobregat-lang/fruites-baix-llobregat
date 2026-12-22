# Fruites del Baix Llobregat — web corporativa

Web corporativa multilingüe (ES · CA · FR · EN · PL) de **Fruites del Baix Llobregat, S.L.**, comercio mayorista de frutas y hortalizas en Mercabarna (Barcelona).

- **Stack:** Next.js 16 exportado a estático · React 19 · TypeScript · Tailwind CSS 4 · next-intl 4
- **Alojamiento:** Cloudflare Workers (archivos estáticos + `worker/index.js`), versionado en GitHub
- **Productos del día:** Google Sheet + carpeta de Drive, a través de `apps-script/Codigo.gs`
- **Sin base de datos, sin formularios, sin precios.** Contacto por WhatsApp, teléfono y email.

> ⚠️ **Antes de publicar en producción**, revisa [`docs/CHECKLIST-PUBLICACION.md`](docs/CHECKLIST-PUBLICACION.md): hay datos de la empresa, textos legales y fotografías que deben confirmarse.

---

**Guías:** [entrega paso a paso](docs/ENTREGA.md) · [una página para la empresa](docs/GUIA-CLIENTE.md) · [fotos por hacer](docs/FOTOS.md) · [datos por confirmar](docs/CHECKLIST-PUBLICACION.md)

## 1. Ejecutar en local

Requisitos: **Node.js ≥ 20.9** (recomendado 22, ver `.nvmrc`) y npm.

```bash
npm install
cp .env.example .env.local   # opcional en local
npm run dev                  # http://localhost:3000 → redirige a /es
```

Igual que en Cloudflare (con el worker): `npm run build && npm run preview`. Para probar los productos, crea `.dev.vars` con `PRODUCTOS_URL=…`.

## 2. Estructura del proyecto

```text
messages/            Todos los textos visibles (es, ca, fr, en, pl)
public/              Logotipo, fotografías y _headers (cabeceras de seguridad)
apps-script/         Código que se pega en el Google Sheet
worker/index.js      Redirección de idioma, /api/productos y /foto/<id>
scripts/             Avisos previos, imágenes reducidas y revisión de traducciones
src/app/[locale]/    Portada y [slug] (crea cada página con su URL en cada idioma)
src/views/           Contenido de cada página interior
src/components/      Piezas de la web
src/data/            company.ts · products.ts · library.ts · images.ts  ← contenido editable
```

### URLs por idioma

Cada página tiene URL propia y localizada (definidas en `src/i18n/routing.ts`):

| Página | ES | CA | FR | EN | PL |
|---|---|---|---|---|---|
| Inicio | `/es` | `/ca` | `/fr` | `/en` | `/pl` |
| Empresa | `/es/empresa` | `/ca/empresa` | `/fr/entreprise` | `/en/company` | `/pl/o-firmie` |
| Productos | `/es/productos` | `/ca/productes` | `/fr/produits` | `/en/products` | `/pl/produkty` |
| Profesionales | `/es/profesionales` | `/ca/professionals` | `/fr/acheteurs-professionnels` | `/en/wholesale-buyers` | `/pl/dla-firm` |
| Proveedores | `/es/productores-proveedores` | `/ca/productors-proveidors` | `/fr/producteurs-fournisseurs` | `/en/growers-suppliers` | `/pl/producenci-dostawcy` |
| Contacto | `/es/contacto` | `/ca/contacte` | `/fr/contact` | `/en/contact` | `/pl/kontakt` |

La raíz `/` redirige al idioma del navegador (o a `/es`). El selector de idioma conserva la página equivalente.

## 3. Editar traducciones y textos

Todos los textos están en `messages/<idioma>.json` con la **misma estructura** en los cinco archivos:

- `meta.*` → títulos y meta descriptions de cada página (SEO)
- `nav.*`, `footer.*`, `common.*` → navegación y elementos comunes
- `home.*`, `company.*`, `products.*`, `professionals.*`, `suppliers.*`, `contact.*` → contenido de cada página
- `today.*`, `direct.*` → productos del día y mensajes de WhatsApp
- `legal.*` → textos legales (pendientes de revisión jurídica)
- `images.*` → texto alternativo (alt) de cada fotografía

Tras editar, ejecuta:

```bash
npm run check:i18n
```

Avisa si falta alguna clave, sobra alguna, está vacía o parece no traducida.

## 4. Modificar productos

Archivo: `src/data/products.ts`.

**Añadir un producto**

1. Añade un objeto a `products`:
   ```ts
   { id: "tomato", category: "vegetables", image: "tomatoes", featured: false, visible: true },
   ```
2. Añade sus textos en los 5 `messages/*.json` → `products.items.tomato` (`name`, `tag`, `description`, `season`).
3. `npm run check:i18n`.

**Retirar un producto:** pon `visible: false` (o elimina el objeto).
**Destacarlo en portada:** `featured: true` (el diseño de portada está pensado para 4 destacados).
**Categorías:** `categories` en el mismo archivo + textos en `products.categories.<id>`.

No publiques precios, calibres, variedades ni disponibilidades no confirmadas.

## 5. Sustituir fotografías y logotipo

### Fotografías

Todas las fotos se gestionan desde **`src/data/images.ts`**. Para cambiar una:

1. Copia la nueva imagen en `public/images/<carpeta>/` (WebP o JPG, ≥ 1600 px de ancho; Next.js genera AVIF/WebP y tamaños responsive automáticamente).
2. En `images.ts` actualiza `src`, `width`, `height`, `source`, `author`, `license` y pon `status: "final"`.
3. Ajusta el texto alternativo en `messages/*.json → images.<id>`.

No hace falta tocar componentes ni páginas.

Las fotos actuales son **provisionales** (Unsplash License). Ver estado y pendientes en el checklist.

### Logotipo

`public/brand/` contiene recortes **fieles** del logotipo original publicado en la ficha de AGEM (solo se ha eliminado el fondo y separado símbolo y denominación; no se ha redibujado nada):

| Archivo | Uso |
|---|---|
| `logo-original-agem.jpg` | Original de referencia (285×180 px) |
| `logo-full.png` | Logo completo (pie, Open Graph, datos estructurados) |
| `logo-symbol.png` + `logo-wordmark.png` | Composición horizontal de la cabecera |

La resolución de origen es baja. **Es imprescindible obtener el logotipo en vectorial (SVG/AI/PDF)** y sustituir estos archivos (mismos nombres) antes de producción. El componente es `src/components/layout/Logo.tsx`. Los iconos `src/app/icon.png` y `apple-icon.png` se generaron a partir del símbolo.

### Paleta

Tokens en `src/styles/globals.css` (`--color-forest`, `--color-ivory`, `--color-sage`, `--color-ochre`, `--color-graphite`, `--color-leaf`…). Tipografías: Fraunces (titulares) e Inter (texto), servidas localmente por `next/font`.

## 6. Datos de la empresa

`src/data/company.ts` centraliza nombre, dirección, puestos, teléfono, email, enlace a Google Maps y datos legales. Cada dato no confirmado tiene `verification.* = false`. Los datos legales con valor `null` (NIF, registro…) **no se muestran**.

Cuando los textos legales estén revisados, pon `legal.reviewed: true`: las páginas legales pasarán a ser indexables y entrarán en el sitemap.

## 7. Productos del día (Google Sheet)

Instalación: instrucciones al principio de `apps-script/Codigo.gs`. La dirección `/exec` se pone en Cloudflare como `PRODUCTOS_URL`.

- **Publicar:** marcar la casilla del producto en la hoja «Productos». La web tarda uno o dos minutos en reflejarlo.
- **Foto propia:** subirla a la carpeta «1. Fotos web» de Drive con el nombre del producto (`calçots.jpg`).
- **Orden de fotos:** la de Drive → la de la biblioteca (`src/data/library.ts`) → ficha con la inicial.
- El título dice «Disponible hoy» solo si la hoja se ha tocado hoy; si no, «Últimas entradas» con la fecha.
- En direcciones provisionales sin hoja conectada salen productos de ejemplo, rotulados «Ejemplo».
- Con el dominio definitivo, sin productos o si Google falla, el bloque desaparece y el resto de la web sigue igual.

## 8. Analítica, consentimiento y buscadores

| Variable | Efecto |
|---|---|
| `NEXT_PUBLIC_GA_ID` | Activa GA4. Aparece el aviso de cookies (Aceptar/Rechazar con igual prominencia) y GA **solo se carga tras aceptar**. Sin esta variable no hay cookies no esenciales ni aviso. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Meta de verificación de Google Search Console |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Meta de verificación de Bing Webmaster Tools |

Search Console / Bing: preferible verificación por **DNS (TXT)** del dominio; después, enviar `https://<dominio>/sitemap.xml`.

## 9. Publicar en Cloudflare

1. Cloudflare → Workers & Pages → crear → importar este repositorio.
2. Build: `npm run build` · Deploy: `npx wrangler deploy` · rama de producción: `main`.
3. Variables de build: las de `.env.example`. Variable del worker: `PRODUCTOS_URL`.
4. Cada cambio en `main` se publica solo.

## 10. Conectar el dominio

El correo de la empresa usa `fruitesdelbaixllobregat.com` (con «del»). En directorios públicos figura otro, `fruitesbaixllobregat.com` (sin «del»). Confirmar cuál es suyo y quién lo gestiona antes de comprar otro.

1. Añadir el dominio a Cloudflare. ⚠️ Antes de cambiar los nameservers, comprobar que se han copiado **todos** los registros, sobre todo los de correo (MX, SPF, DKIM, DMARC).
2. Worker → Settings → Domains & Routes → añadir el dominio.
3. `NEXT_PUBLIC_SITE_URL` = dominio y `NEXT_PUBLIC_ALLOW_INDEXING=true`. El build se detiene si falta el WhatsApp o el NIF.
4. Desactivar la dirección `*.workers.dev` y enviar `/sitemap.xml` en Google Search Console.

## 11. Entrega

Repositorio (Transfer ownership), Cloudflare, dominio y Google Sheet deben quedar a nombre de la empresa.

## 12. Revisar el SEO

Implementado:

- Renderizado estático (SSG) de las 45 páginas (9 × 5 idiomas)
- `title` y `meta description` únicos y localizados por página (`messages/*.json → meta`)
- Canonical autorreferencial y `hreflang` (es, ca, fr, en, pl + `x-default` → español) en cada página
- `sitemap.xml` multilingüe con alternativas `xhtml:link`
- `robots.txt` dependiente del entorno
- Open Graph y Twitter Cards localizados; imagen OG 1200×630
- Schema.org: `Organization`, `WholesaleStore` (LocalBusiness), `WebSite`, `ContactPoint`, `BreadcrumbList` (sin reseñas, ratings ni datos inventados)
- Un único `H1` por página, migas de pan, enlazado interno, alt localizado
- `next/image` con AVIF/WebP, `sizes` responsive, carga diferida y prioridad en el hero

Cómo revisarlo:

```bash
npm run build && npm run preview
```

```bash
curl -s http://localhost:8787/sitemap.xml | head -40
```

- Ver código fuente de cualquier página: `<link rel="canonical">`, `<link rel="alternate" hreflang>`, `og:*`, `application/ld+json`.
- Tras publicar: [Rich Results Test](https://search.google.com/test/rich-results), PageSpeed Insights, informe de *Segmentación internacional* y *Páginas* en Search Console.

Palabras clave objetivo por idioma: ver [`docs/SEO.md`](docs/SEO.md).

## 13. Comprobaciones de calidad

```bash
npm run check   # i18n + lint + typecheck + tests + build
```

Accesibilidad (referencia WCAG 2.2 AA): enlace "saltar al contenido", foco visible, navegación por teclado (incluido menú móvil con Escape y foco atrapado), contraste AA de la paleta, `prefers-reduced-motion` respetado.
