"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { visibleProducts } from "@/data/products";
import type { ImageId } from "@/data/images";
import { images } from "@/data/images";
import { describe } from "@/data/library";
import type { Locale } from "@/i18n/routing";
import { WhatsAppLink } from "../contact/WhatsAppLink";
import { Container } from "../ui/Container";
import { ChatIcon } from "../ui/Icons";

type Item = { nombre: string; origen: string; nota: string; foto: string | null };
const copy = {
  es: ["Nuestros productos por temporada", "Campañas orientativas. Consúltanos para confirmar disponibilidad.", "Todos", "Primavera", "Verano", "Otoño", "Invierno", "Según campaña"],
  ca: ["Els nostres productes per temporada", "Campanyes orientatives. Consulta’ns per confirmar la disponibilitat.", "Tots", "Primavera", "Estiu", "Tardor", "Hivern", "Segons campanya"],
  en: ["Our seasonal produce", "Seasons are approximate. Contact us to confirm availability.", "All", "Spring", "Summer", "Autumn", "Winter", "Varies by harvest"],
  fr: ["Nos produits par saison", "Saisons indicatives. Contactez-nous pour confirmer la disponibilité.", "Tous", "Printemps", "Été", "Automne", "Hiver", "Selon la récolte"],
  pl: ["Nasze produkty według sezonu", "Terminy są orientacyjne. Skontaktuj się z nami, aby potwierdzić dostępność.", "Wszystkie", "Wiosna", "Lato", "Jesień", "Zima", "Zależnie od zbiorów"],
};

// Primavera, verano, otoño e invierno. Sin fechas confirmadas: grupo aparte.
const seasons: Record<string, number[]> = {
  artichoke: [3, 4, 1],
  mandarin: [3, 4],
  melon: [1, 2],
};

export function TodayProducts({ variant }: { variant: "home" | "page" }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("products.items");
  const [title, body, ...filters] = copy[locale];
  const [selected, select] = useState(0);
  const [rows, setRows] = useState<Item[]>([]);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch("/api/productos", { signal: ctrl.signal })
      .then((r) => r.ok ? r.json() : null)
      .then((data) => {
        if (!ctrl.signal.aborted && Array.isArray(data?.productos)) setRows(data.productos);
      })
      .catch(() => {}); // El catálogo también funciona sin la hoja.
    return () => ctrl.abort();
  }, []);

  const remaining = new Set(rows);
  const catalog = visibleProducts.map(({ id, image }) => {
    const name = t(`${id}.name`);
    const match = rows.find(row => describe(row.nombre, locale).name.toLowerCase() === name.toLowerCase());
    if (match) remaining.delete(match);
    return {
      name, image, season: t(`${id}.season`), groups: seasons[id] ?? [5],
      item: match ?? { nombre: name, origen: "", nota: "", foto: null },
    };
  });
  const all = [...catalog, ...Array.from(remaining, item => ({
    ...describe(item.nombre, locale), item, groups: [5], season: filters[5]!,
  }))];
  const items = all.filter(p => !selected || p.groups.includes(selected));

  return (
    <section aria-labelledby="today-title" data-variant={variant} className="py-16 lg:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 id="today-title" className="max-w-3xl text-[2.2rem] leading-[1.06] text-forest sm:text-6xl">{title}</h2>
          </div>
          <p className="max-w-md text-stone">{body}</p>
        </div>
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-labelledby="today-title">
          {filters.map((label, index) => (
            <button type="button" key={label} aria-pressed={selected === index} onClick={() => select(index)}
              className="min-h-11 rounded-full border border-forest/20 px-4 font-medium text-forest hover:border-forest aria-pressed:bg-forest aria-pressed:text-ivory">
              {label}
            </button>
          ))}
        </div>
        <ul aria-live="polite" className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-6">
          {items.map(({ item, name, image, season }, i) => (
            <Card key={JSON.stringify([name, item.foto, i])} item={item} name={name} image={image} season={season} />
          ))}
        </ul>
      </Container>
    </section>
  );
}

function Card({ item, name, image, season }: { item: Item; name: string; image?: ImageId; season: string }) {
  const t = useTranslations("today");
  const [broken, setBroken] = useState(false);
  const own = item.foto && !broken;

  return (
    <li className="flex flex-col">
      <div className="zoom-on-hover relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-forest">
        {own ? (
          // Foto subida por la empresa: ya llega redimensionada por el worker
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.foto!} alt="" loading="lazy" decoding="async" onError={() => setBroken(true)} className="absolute inset-0 size-full object-cover" />
        ) : image ? (
          <Image src={images[image].src} alt="" fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover" />
        ) : (
          <NameTile name={name} />
        )}
      </div>
      <h3 className="mt-4 text-xl leading-tight text-forest sm:text-2xl">{name}</h3>
      <p className="mt-2 text-sm font-medium text-forest">{season}</p>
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
