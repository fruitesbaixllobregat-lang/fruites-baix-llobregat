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
  "it": {
    "title": "Prodotti principali",
    "intro": "Stagioni indicative. Contattaci per verificare la disponibilità.",
    "filters": [
      "Tutti",
      "Primavera",
      "Estate",
      "Autunno",
      "Inverno"
    ],
    "cards": [
      {
        "name": "Meloni e angurie",
        "rows": [
          ["Melone", "Verde Piel de Sapo · Giallo · Galia"],
          ["Anguria", "Nera · Striata senza semi"]
        ]
      },
      {
        "name": "Ortaggi di Almería",
        "rows": [
          ["Melanzana nera", "Zucchina"],
          ["Cetriolo", "Francese · Mini · Olandese"],
          ["Peperone", "Lamuyo rosso · Lamuyo verde · California rosso · California verde · California giallo"],
          ["Pomodoro", "A pera · A grappolo · Tondo"]
        ]
      },
      {
        "name": "Carciofo verde",
        "rows": [
          ["Calibro", "Grosso"],
          ["Mercato", "Francia"]
        ]
      },
      {
        "name": "Mandarini di Huelva",
        "rows": [
          ["Marchi", "Tartessos · 7 Sabores del Atlántico"],
          ["Clementine e arance", "Con foglie"]
        ]
      }
    ]
  },
  "es": {
    "title": "Principales productos",
    "intro": "Temporadas orientativas. Consulta la disponibilidad de cada campaña.",
    "filters": [
      "Todos",
      "Primavera",
      "Verano",
      "Otoño",
      "Invierno"
    ],
    "cards": [
      {
        "name": "Melón y sandía",
        "rows": [
          ["Melón", "Verde Piel de Sapo · Amarillo · Galia"],
          ["Sandía", "Negra · Rayada sin pepitas"]
        ]
      },
      {
        "name": "Hortalizas de Almería",
        "rows": [
          ["Berenjena negra", "Calabacín"],
          ["Pepino", "Francés · Mini · Holandés"],
          ["Pimiento", "Lamuyo rojo · Lamuyo verde · California rojo · California verde · California amarillo"],
          ["Tomate", "Pera · Rama · Bola"]
        ]
      },
      {
        "name": "Alcachofa verde",
        "rows": [
          ["Calibre", "Gordo"],
          ["Destino", "Mercado francés"]
        ]
      },
      {
        "name": "Mandarinas de Huelva",
        "rows": [
          ["Marcas", "Tartessos · 7 Sabores del Atlántico"],
          ["Clementina y naranja", "Hoja"]
        ]
      }
    ]
  },
  "ca": {
    "title": "Productes principals",
    "intro": "Temporades orientatives. Consulta la disponibilitat de cada campanya.",
    "filters": [
      "Tots",
      "Primavera",
      "Estiu",
      "Tardor",
      "Hivern"
    ],
    "cards": [
      {
        "name": "Meló i síndria",
        "rows": [
          ["Meló", "Verd Pell de Gripau · Groc · Gàl·lia"],
          ["Síndria", "Negra · Ratllada sense llavors"]
        ]
      },
      {
        "name": "Hortalisses d’Almeria",
        "rows": [
          ["Albergínia negra", "Carbassó"],
          ["Cogombre", "Francès · Mini · Holandès"],
          ["Pebrot", "Lamuyo vermell · Lamuyo verd · California vermell · California verd · California groc"],
          ["Tomàquet", "Pera · De branca · Bola"]
        ]
      },
      {
        "name": "Carxofa verda",
        "rows": [
          ["Calibre", "Gros"],
          ["Destinació", "Mercat francès"]
        ]
      },
      {
        "name": "Mandarines de Huelva",
        "rows": [
          ["Marques", "Tartessos · 7 Sabores del Atlántico"],
          ["Clementina i taronja", "Fulla"]
        ]
      }
    ]
  },
  "en": {
    "title": "Main products",
    "intro": "Seasons are approximate. Contact us to confirm availability.",
    "filters": [
      "All",
      "Spring",
      "Summer",
      "Autumn",
      "Winter"
    ],
    "cards": [
      {
        "name": "Melons and watermelons",
        "rows": [
          ["Melon", "Green Piel de Sapo · Yellow · Galia"],
          ["Watermelon", "Black · Seedless striped"]
        ]
      },
      {
        "name": "Vegetables from Almería",
        "rows": [
          ["Black aubergine", "Courgette"],
          ["Cucumber", "French · Mini · Dutch"],
          ["Pepper", "Red Lamuyo · Green Lamuyo · Red California · Green California · Yellow California"],
          ["Tomato", "Plum · Vine · Round"]
        ]
      },
      {
        "name": "Green artichokes",
        "rows": [
          ["Size", "Large"],
          ["Market", "France"]
        ]
      },
      {
        "name": "Mandarins from Huelva",
        "rows": [
          ["Brands", "Tartessos · 7 Sabores del Atlántico"],
          ["Clementines and oranges", "With leaves"]
        ]
      }
    ]
  },
  "fr": {
    "title": "Nos principaux produits",
    "intro": "Saisons indicatives. Contactez-nous pour vérifier les disponibilités.",
    "filters": [
      "Tous",
      "Printemps",
      "Été",
      "Automne",
      "Hiver"
    ],
    "cards": [
      {
        "name": "Melons et pastèques",
        "rows": [
          ["Melon", "Vert Piel de Sapo · Jaune · Galia"],
          ["Pastèque", "Noire · Rayée sans pépins"]
        ]
      },
      {
        "name": "Légumes d’Almería",
        "rows": [
          ["Aubergine noire", "Courgette"],
          ["Concombre", "Français · Mini · Hollandais"],
          ["Poivron", "Lamuyo rouge · Lamuyo vert · California rouge · California vert · California jaune"],
          ["Tomate", "Poire · En grappe · Ronde"]
        ]
      },
      {
        "name": "Artichauts verts",
        "rows": [
          ["Calibre", "Gros"],
          ["Marché", "France"]
        ]
      },
      {
        "name": "Mandarines de Huelva",
        "rows": [
          ["Marques", "Tartessos · 7 Sabores del Atlántico"],
          ["Clémentines et oranges", "Avec feuilles"]
        ]
      }
    ]
  },
  "pl": {
    "title": "Główne produkty",
    "intro": "Sezony są orientacyjne. Skontaktuj się z nami, aby potwierdzić dostępność.",
    "filters": [
      "Wszystkie",
      "Wiosna",
      "Lato",
      "Jesień",
      "Zima"
    ],
    "cards": [
      {
        "name": "Melony i arbuzy",
        "rows": [
          ["Melon", "Zielony Piel de Sapo · Żółty · Galia"],
          ["Arbuz", "Czarny · Pasiasty bez pestek"]
        ]
      },
      {
        "name": "Warzywa z Almeríi",
        "rows": [
          ["Czarny bakłażan", "Cukinia"],
          ["Ogórek", "Francuski · Mini · Holenderski"],
          ["Papryka", "Lamuyo czerwona · Lamuyo zielona · California czerwona · California zielona · California żółta"],
          ["Pomidor", "Gruszkowy · Gałązkowy · Okrągły"]
        ]
      },
      {
        "name": "Zielone karczochy",
        "rows": [
          ["Kaliber", "Duży"],
          ["Rynek", "Francja"]
        ]
      },
      {
        "name": "Mandarynki z Huelvy",
        "rows": [
          ["Marki", "Tartessos · 7 Sabores del Atlántico"],
          ["Klementynki i pomarańcze", "Z liśćmi"]
        ]
      }
    ]
  }
} as const;

// 1 primavera, 2 verano, 3 otoño, 4 invierno. Campañas orientativas.
const groups: { photos: ImageId[]; seasons: number[] }[] = [
  { photos: ["melon", "watermelon"], seasons: [1, 2] },
  { photos: ["eggplant", "peppers"], seasons: [3, 4, 1] },
  { photos: ["artichokes"], seasons: [3, 4, 1] },
  { photos: ["tartessos", "sieteSabores"], seasons: [3, 4] },
];

export function TodayProducts({ variant }: { variant: "home" | "page" }) {
  const labels = copy[useLocale() as Locale];
  const t = useTranslations("today");
  const [selected, select] = useState(0);
  return (
    <section id="principales-productos" aria-labelledby="products-heading" data-variant={variant} className="scroll-mt-20 py-14 lg:py-20">
      <Container>
        <h2 id="products-heading" className="text-4xl text-forest sm:text-6xl">{labels.title}</h2>
        <p className="mt-4 text-stone">{labels.intro}</p>
        <div className="my-7 flex flex-wrap gap-2" role="group" aria-labelledby="products-heading">
          {labels.filters.map((label, index) => (
            <button type="button" key={label} aria-pressed={selected === index} onClick={() => select(index)}
              className="min-h-11 rounded-full border border-forest/20 px-4 font-medium text-forest hover:border-forest aria-pressed:bg-forest aria-pressed:text-ivory">
              {label}
            </button>
          ))}
        </div>
        <ul aria-live="polite" className="grid gap-6 md:grid-cols-2">
          {groups.map(({ photos, seasons }, index) => {
            if (selected && !seasons.includes(selected)) return null;
            const { name, rows } = labels.cards[index]!;
            return (
              <li key={name} className="flex flex-col overflow-hidden rounded-3xl border border-forest/10 bg-white">
                <div className="flex aspect-[5/2] gap-1">
                  {photos.map(id => (
                    <div className="relative flex-1" key={id}>
                      <Image src={images[id].src} alt="" fill sizes="(min-width: 768px) 45vw, 95vw" className="object-cover" />
                    </div>
                  ))}
                </div>
                <div className="flex flex-1 flex-col items-start p-5 sm:p-7">
                  <p className="text-sm font-semibold text-forest">{seasons.map(n => labels.filters[n]).join(" · ")}</p>
                  <h3 className="mt-2 text-3xl text-forest">{name}</h3>
                  <ul className="my-4 w-full divide-y divide-forest/10 border-y border-forest/10 text-[0.95rem] leading-snug">
                    {rows.map(([label, value], row) => (
                      <li key={label} className="grid grid-cols-[36%_1fr] items-baseline gap-2 py-2">
                        <span className="font-semibold text-forest">{label}</span>
                        <span className={index === 1 && row === 0 ? "font-semibold text-forest" : "text-stone"}>{value}</span>
                      </li>
                    ))}
                  </ul>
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
