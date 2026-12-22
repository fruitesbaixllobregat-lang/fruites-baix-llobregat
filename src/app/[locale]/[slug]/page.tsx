import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { type AppPathname, type Locale, routing } from "@/i18n/routing";
import type { LocaleParams } from "@/lib/page";
import * as avisoLegal from "@/views/aviso-legal";
import * as contacto from "@/views/contacto";
import * as cookies from "@/views/cookies";
import * as empresa from "@/views/empresa";
import * as privacidad from "@/views/privacidad";
import * as productos from "@/views/productos";
import * as profesionales from "@/views/profesionales";
import * as proveedores from "@/views/proveedores";

/**
 * Genera cada página con su URL en cada idioma (/es/productos, /ca/productes…).
 * La web es estática: no hay middleware que traduzca las rutas, así que se crean aquí.
 */
type InnerPath = Exclude<AppPathname, "/">;
type View = {
  default: (p: LocaleParams) => Promise<ReactNode>;
  generateMetadata: (p: LocaleParams) => Promise<Metadata>;
};

const views: Record<InnerPath, View> = {
  "/empresa": empresa,
  "/productos": productos,
  "/profesionales": profesionales,
  "/proveedores": proveedores,
  "/contacto": contacto,
  "/aviso-legal": avisoLegal,
  "/privacidad": privacidad,
  "/cookies": cookies,
};
const paths = Object.keys(views) as InnerPath[];
const slugOf = (path: InnerPath, locale: Locale) => routing.pathnames[path][locale].slice(1);

type Params = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => paths.map((path) => ({ locale, slug: slugOf(path, locale) })));
}

async function viewFor(params: Params["params"]): Promise<View> {
  const { locale, slug } = await params;
  const path = paths.find((p) => slugOf(p, locale as Locale) === slug);
  if (!path) notFound();
  return views[path];
}

export async function generateMetadata({ params }: Params) {
  return (await viewFor(params)).generateMetadata({ params });
}

export default async function InnerPage({ params }: Params) {
  const { default: View } = await viewFor(params);
  return View({ params });
}
