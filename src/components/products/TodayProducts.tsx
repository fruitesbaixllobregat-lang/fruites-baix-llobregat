"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { demoProducts, isTrialHost } from "@/data/demo";
import { images } from "@/data/images";
import { describe } from "@/data/library";
import type { Locale } from "@/i18n/routing";
import { WhatsAppLink } from "../contact/WhatsAppLink";
import { ButtonLink } from "../ui/Button";
import { Container } from "../ui/Container";
import { Eyebrow } from "../ui/Eyebrow";
import { ChatIcon } from "../ui/Icons";

type Item = { nombre: string; origen: string; nota: string; foto: string | null };
type Data = { actualizado: string | null; productos: Item[]; demo?: boolean };

const HOME_LIMIT = 8;
const day = (d: Date) => d.toLocaleDateString("en-CA", { timeZone: "Europe/Madrid" });

/**
 * Productos del día, leídos del Google Sheet. Si no hay ninguno o Google no responde,
 * el bloque no aparece y la web sigue completa con el catálogo habitual.
 */
export function TodayProducts({ variant }: { variant: "home" | "page" }) {
  const t = useTranslations("today");
  const locale = useLocale() as Locale;
  const [data, setData] = useState<Data | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch("/api/productos", { signal: ctrl.signal })
      .then((r) => (r.ok ? (r.json() as Promise<Data>) : Promise.reject(new Error(String(r.status)))))
      .catch((): Data => ({ actualizado: null, productos: [] }))
      .then((d) => {
        if (ctrl.signal.aborted) return;
        const demo = d.productos.length === 0 && isTrialHost(window.location.hostname);
        setData(demo ? { actualizado: new Date().toISOString(), productos: demoProducts, demo } : d);
      });
    return () => ctrl.abort();
  }, []);

  if (data?.productos.length === 0) return null;

  const updated = data?.actualizado ? new Date(data.actualizado) : null;
  const isToday = updated ? day(updated) === day(new Date()) : false;
  const all = data?.productos ?? [];
  const items = variant === "home" ? all.slice(0, HOME_LIMIT) : all;

  return (
    <section aria-labelledby="today-title" aria-busy={!data} className="py-16 lg:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Eyebrow>
              {data?.demo
                ? t("demo")
                : updated
                ? t("updated", { date: updated.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/Madrid" }) })
                : t("eyebrow")}
            </Eyebrow>
            <h2 id="today-title" className="mt-5 text-[2.2rem] leading-[1.06] text-forest sm:text-6xl">
              {!data || isToday ? t("titleToday") : t("titleLast")}
            </h2>
          </div>
          <p className="max-w-md text-stone">{t("body")}</p>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:mt-14 lg:grid-cols-4 lg:gap-y-10">
          {!data && Array.from({ length: 4 }, (_, i) => <li key={i} className="aspect-[4/5] animate-pulse rounded-[1.25rem] bg-ivory-deep" />)}
          {items.map((p, i) => (
            <Card key={`${p.nombre}-${i}`} item={p} locale={locale} />
          ))}
        </ul>

        {all.length > items.length && (
          <div className="mt-10">
            <ButtonLink href="/productos" variant="outline">
              {t("all", { count: all.length })}
            </ButtonLink>
          </div>
        )}
      </Container>
    </section>
  );
}

function Card({ item, locale }: { item: Item; locale: Locale }) {
  const t = useTranslations("today");
  const { name, image } = describe(item.nombre, locale);
  const [broken, setBroken] = useState(false);
  const own = item.foto && !broken;

  return (
    <li className="flex flex-col">
      <div className="zoom-on-hover relative aspect-square overflow-hidden rounded-[1.25rem] bg-forest">
        {own ? (
          // Foto subida por la empresa: ya llega redimensionada por el worker
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.foto!} alt="" loading="lazy" decoding="async" onError={() => setBroken(true)} className="absolute inset-0 size-full object-cover" />
        ) : image ? (
          <Image src={images[image].src} alt="" fill sizes="(min-width: 1024px) 24vw, (min-width: 768px) 33vw, 50vw" className="object-cover" />
        ) : (
          <NameTile name={name} />
        )}
      </div>
      <h3 className="mt-4 text-xl leading-tight text-forest sm:text-2xl">{name}</h3>
      {(item.origen || item.nota) && (
        <p className="mt-1.5 text-[0.95rem] leading-snug text-stone">{[item.origen, item.nota].filter(Boolean).join(" · ")}</p>
      )}
      <WhatsAppLink
        text={t("message", { product: name })}
        label={`${t("askLong")}: ${name}`}
        className="mt-auto inline-flex min-h-11 items-center gap-2 self-start pt-2 text-[0.95rem] font-medium text-forest"
      >
        <ChatIcon className="size-[1.1rem] shrink-0" /> <span className="link-underline">{t("ask")}</span>
      </WhatsAppLink>
    </li>
  );
}

/** Ficha sin foto: la inicial en grande, con los colores de la marca. */
function NameTile({ name }: { name: string }) {
  const tones = ["bg-forest text-sage", "bg-sage text-forest", "bg-ochre text-forest-deep"];
  const tone = tones[[...name].reduce((n, c) => n + c.charCodeAt(0), 0) % tones.length];
  return (
    <div aria-hidden className={`absolute inset-0 overflow-hidden ${tone}`}>
      <span className="absolute -bottom-[0.16em] left-[0.06em] font-display text-[13rem] leading-none sm:text-[17rem]">{name.charAt(0).toUpperCase()}</span>
    </div>
  );
}
