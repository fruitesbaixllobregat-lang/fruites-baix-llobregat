"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import type { ImageId } from "@/data/images";
import { images } from "@/data/images";
import type { Locale } from "@/i18n/routing";
import { WhatsAppLink } from "../contact/WhatsAppLink";
import { Container } from "../ui/Container";
import { ChatIcon } from "../ui/Icons";

const copy = {
  it: ["Prodotti principali", "Stagioni indicative. Contattaci per verificare la disponibilità.", "Tutti", "Primavera", "Estate", "Autunno", "Inverno", "Meloni e angurie", "Meloni verdi e angurie, soprattutto della marca Doña Ramoncita.", "Ortaggi di Almería", "Melanzane nere e zucchine. Cetrioli francesi, mini e olandesi. Peperoni Lamuyo rossi e verdi e peperoni California. Pomodori a pera, a grappolo e tondi.", "Carciofo verde", "Per il mercato francese selezioniamo carciofi di calibro leggermente superiore alla media.", "Clementine e arance", "Arance e mandarini, comprese le clementine, provengono da Huelva. Le clementine e le arance sono sempre con foglie."],
  es: ["Principales productos", "Temporadas orientativas. Consulta la disponibilidad de cada campaña.", "Todos", "Primavera", "Verano", "Otoño", "Invierno", "Melón y sandía", "Melón verde y sandía, principalmente de la marca Doña Ramoncita.", "Hortalizas de Almería", "Berenjena negra y calabacín. Pepino francés, mini y holandés. Pimiento Lamuyo rojo, Lamuyo verde y California. Tomate pera, rama y bola.", "Alcachofa verde", "Para el mercado francés seleccionamos alcachofas de un calibre algo mayor de lo habitual.", "Clementina y naranja", "Naranjas y mandarinas de Huelva. Las clementinas y las naranjas se sirven siempre con hoja."],
  ca: ["Productes principals", "Temporades orientatives. Consulta la disponibilitat de cada campanya.", "Tots", "Primavera", "Estiu", "Tardor", "Hivern", "Meló i síndria", "Meló verd i síndria, principalment de la marca Doña Ramoncita.", "Hortalisses d’Almeria", "Albergínia negra i carbassó. Cogombre francès, mini i holandès. Pebrot Lamuyo vermell, Lamuyo verd i California. Tomàquet pera, de branca i bola.", "Carxofa verda", "Per al mercat francès seleccionem carxofes d’un calibre una mica més gran de l’habitual.", "Clementina i taronja", "Taronges i mandarines de Huelva. Les clementines i les taronges se serveixen sempre amb fulla."],
  en: ["Main products", "Seasons are approximate. Contact us to confirm availability.", "All", "Spring", "Summer", "Autumn", "Winter", "Melons and watermelons", "Green melons and watermelons, mainly from Doña Ramoncita.", "Vegetables from Almería", "Black aubergines and courgettes. French, mini and Dutch cucumbers. Red and green Lamuyo peppers and California bell peppers. Plum, vine and round tomatoes.", "Green artichokes", "We select slightly larger artichokes for the French market.", "Clementines and oranges", "Oranges and mandarins from Huelva. Our clementines and oranges always come with leaves attached."],
  fr: ["Nos principaux produits", "Saisons indicatives. Contactez-nous pour vérifier les disponibilités.", "Tous", "Printemps", "Été", "Automne", "Hiver", "Melons et pastèques", "Melons verts et pastèques, principalement de la marque Doña Ramoncita.", "Légumes d’Almería", "Aubergines noires et courgettes. Concombres français, mini et hollandais. Poivrons Lamuyo rouges et verts et poivrons California. Tomates poire, en grappe et rondes.", "Artichauts verts", "Pour le marché français, nous sélectionnons des artichauts d’un calibre légèrement supérieur à la normale.", "Clémentines et oranges", "Oranges et mandarines de Huelva. Nos clémentines et nos oranges sont toujours proposées avec feuilles."],
  pl: ["Główne produkty", "Sezony są orientacyjne. Skontaktuj się z nami, aby potwierdzić dostępność.", "Wszystkie", "Wiosna", "Lato", "Jesień", "Zima", "Melony i arbuzy", "Zielone melony i arbuzy, głównie marki Doña Ramoncita.", "Warzywa z Almeríi", "Czarne bakłażany i cukinie. Ogórki francuskie, mini i holenderskie. Papryka Lamuyo czerwona i zielona oraz California. Pomidory gruszkowe, gałązkowe i okrągłe.", "Zielone karczochy", "Na rynek francuski wybieramy karczochy nieco większe niż zwykle.", "Klementynki i pomarańcze", "Pomarańcze i mandarynki z regionu Huelva. Klementynki i pomarańcze zawsze oferujemy z liśćmi."],
} as const;

// 1 primavera, 2 verano, 3 otoño, 4 invierno. Campañas orientativas.
const groups: { photos: ImageId[]; seasons: number[] }[] = [
  { photos: ["melon", "watermelon"], seasons: [1, 2] },
  { photos: ["eggplant", "peppers"], seasons: [3, 4, 1] },
  { photos: ["artichokes"], seasons: [3, 4, 1] },
  { photos: ["mandarins", "citrusPile"], seasons: [3, 4] },
];

export function TodayProducts({ variant }: { variant: "home" | "page" }) {
  const labels = copy[useLocale() as Locale];
  const t = useTranslations("today");
  const [selected, select] = useState(0);
  return (
    <section id="principales-productos" aria-labelledby="products-heading" data-variant={variant} className="scroll-mt-20 py-14 lg:py-20">
      <Container>
        <h2 id="products-heading" className="text-4xl text-forest sm:text-6xl">{labels[0]}</h2>
        <p className="mt-4 text-stone">{labels[1]}</p>
        <div className="my-7 flex flex-wrap gap-2" role="group" aria-labelledby="products-heading">
          {labels.slice(2, 7).map((label, index) => (
            <button type="button" key={label} aria-pressed={selected === index} onClick={() => select(index)}
              className="min-h-11 rounded-full border border-forest/20 px-4 font-medium text-forest hover:border-forest aria-pressed:bg-forest aria-pressed:text-ivory">
              {label}
            </button>
          ))}
        </div>
        <ul aria-live="polite" className="grid gap-6 md:grid-cols-2">
          {groups.map(({ photos, seasons }, index) => {
            if (selected && !seasons.includes(selected)) return null;
            const name = labels[7 + index * 2]!;
            return (
              <li key={name} className="flex flex-col overflow-hidden rounded-3xl border border-forest/10 bg-white">
                <div className="flex aspect-[5/2] gap-1">
                  {photos.map(id => (
                    <div className="relative flex-1" key={id}>
                      <Image src={images[id].src} alt="" fill sizes="(min-width: 768px) 45vw, 95vw" className={id === "watermelon" ? "object-cover object-bottom" : "object-cover"} />
                    </div>
                  ))}
                </div>
                <div className="flex flex-1 flex-col items-start p-5 sm:p-7">
                  <p className="text-sm font-semibold text-forest">{seasons.map(n => labels[n + 2]).join(" · ")}</p>
                  <h3 className="mt-2 text-3xl text-forest">{name}</h3>
                  <p className="mt-2 mb-3 text-stone">{labels[8 + index * 2]}</p>
                  <WhatsAppLink text={t("message", { product: name })} label={`${t("askLong")}: ${name}`}
                    className="mt-auto inline-flex min-h-11 items-center gap-2 font-medium text-forest">
                    <ChatIcon className="size-5" /> <span className="link-underline">{t("ask")}</span>
                  </WhatsAppLink>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
