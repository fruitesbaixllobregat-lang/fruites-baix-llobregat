import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cloudflare Workers Builds publica main en el dominio definitivo.
  env: {
    NEXT_PUBLIC_ALLOW_INDEXING: process.env.WORKERS_CI_BRANCH === "main"
      ? "true"
      : process.env.NEXT_PUBLIC_ALLOW_INDEXING ?? "false",
  },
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
