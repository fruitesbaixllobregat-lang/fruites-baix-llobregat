import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

// Web estática: `next build` deja todo en /out y Cloudflare lo sirve.
// Cabeceras de seguridad → public/_headers · Redirección de idioma y productos → worker/index.js
const nextConfig: NextConfig = {
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    // Deben coincidir con los anchos de scripts/build-images.mjs
    deviceSizes: [640, 1080, 1600, 2400],
    imageSizes: [384],
  },
};

export default withNextIntl(nextConfig);
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Sustituye al plugin de next-intl, que carga @swc/core y falla en Cloudflare
  turbopack: { resolveAlias: { "next-intl/config": "./src/i18n/request.ts" } },
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [640, 1080, 1600, 2400],
    imageSizes: [384],
  },
};

export default nextConfig;
