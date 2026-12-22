"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { images } from "@/data/images";
import { visibleProducts, type CategoryId } from "@/data/products";
import { WhatsAppLink } from "../contact/WhatsAppLink";
import { Container } from "../ui/Container";
import { SiteImage } from "../ui/SiteImage";
import { ChatIcon } from "../ui/Icons";

const campaigns: Record<CategoryId, number[]> = {
  vegetables: [3, 4, 1], local: [3, 4, 1], citrus: [3, 4],
  melons: [1, 2], specialties: [],
};

export function TodayProducts({ variant }: { variant: "home" | "page" }) {
  const t = useTranslations("today");
  const items = useTranslations("products.items");
  const filters = t.raw("filters") as string[];
  const [selected, select] = useState(0);
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const month = Number(new Intl.DateTimeFormat("en", { timeZone: "Europe/Madrid", month: "numeric" }).format());
    const frame = requestAnimationFrame(() => setCurrent(Math.floor((month % 12) / 3) || 4));
    const resetFilter = () => select(0);
    window.addEventListener("hashchange", resetFilter);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", resetFilter);
    };
  }, []);
  const active = (category: CategoryId) => campaigns[category].includes(current);
  const products = visibleProducts.filter(p => !selected || campaigns[p.category].includes(selected) || !campaigns[p.category].length)
    .sort((a,b) => Number(active(b.category)) - Number(active(a.category)));
  return (
    <section id="principales-productos" aria-labelledby="products-heading" data-variant={variant} className="scroll-mt-20 py-14 lg:py-20">
      <Container>
        <h2 id="products-heading" className="text-4xl text-forest sm:text-6xl">{t("title")}</h2>
        <p className="mt-4 text-stone">{t("intro")}</p>
        <div className="my-7 flex flex-wrap gap-2" role="group" aria-labelledby="products-heading">
          {filters.map((label, index) => (
            <button type="button" key={label} aria-pressed={selected === index} onClick={() => select(index)}
              className="min-h-11 rounded-full border border-forest/20 px-4 font-medium text-forest hover:border-forest aria-pressed:bg-forest aria-pressed:text-ivory">
              {label}
            </button>
          ))}
        </div>
        <ul aria-live="polite" className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map(({id, image, category}) => {
            const name = items(`${id}.name`);
            const photos = id === "zucchini" ? [image, "whiteZucchini"] as const : id === "mandarin" ? ["tartessos", "sieteSabores"] as const : [image];
            return (
              <li key={id} id={id} className="flex scroll-mt-28 flex-col overflow-hidden rounded-3xl border border-forest/10 bg-white">
                <div className={id === "zucchini" ? "flex aspect-[5/2] items-center gap-1 bg-ivory" : "flex aspect-[5/2] gap-1"}>
                  {photos.map(photo => (
                    <div className="relative flex-1" key={photo} style={id === "zucchini" ? { flexGrow: images[photo].width / images[photo].height, aspectRatio: images[photo].width / images[photo].height } : undefined}>
                      <SiteImage id={photo} sizes="(min-width:1280px) 30vw, (min-width:768px) 45vw, 95vw" />
                    </div>
                  ))}
                </div>
                <div className="flex flex-1 flex-col items-start p-6">
                  <p className={active(category) ? "rounded-full bg-forest px-3 py-1 text-sm text-ivory" : "py-1 text-sm text-stone"}>
                    {campaigns[category].map(n => filters[n]).join(" · ") || items(`${id}.season`)}
                  </p>
                  <h3 className="mt-3 text-3xl text-forest">{name}</h3>
                  <p className="my-4 text-stone">{items(`${id}.description`)}</p>
                  <WhatsAppLink text={t("message", { product: name })} label={`${t("askLong")}: ${name}`}
                    className="mt-auto inline-flex min-h-11 items-center gap-2 font-medium text-forest">
                    <ChatIcon className="size-5" /> <span className="link-underline">{t("ask")} · WhatsApp</span>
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
