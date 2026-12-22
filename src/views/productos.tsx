import { DailyList } from "@/components/contact/DailyList";
import { getTranslations } from "next-intl/server";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { SiteImage } from "@/components/ui/SiteImage";
import { TodayProducts } from "@/components/products/TodayProducts";
import { categories } from "@/data/products";
import { type LocaleParams, resolveLocale } from "@/lib/page";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams) {
  return buildMetadata(await resolveLocale(params), "/productos");
}

export default async function ProductsPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = await getTranslations("products");
  const tn = await getTranslations("nav");
  const tc = await getTranslations("common");

  return (
    <>
      <PageHero
        locale={locale}
        href="/productos"
        crumb={tn("products")}
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        lead={t("hero.lead")}
        image="artichokes"
      >
        <ButtonLink href="/profesionales">{tc("checkAvailability")}</ButtonLink>
      </PageHero>
      <DailyList />

      <TodayProducts variant="page" />

      {/* Aviso de surtido */}
      <Container>
        <p role="note" className="rounded-2xl border border-ochre/50 bg-ochre/10 px-6 py-5 text-[1.02rem] leading-relaxed text-forest">
          {tc("assortmentNotice")}
        </p>
      </Container>

      <section className="grain bg-ivory-deep py-16 lg:py-28" aria-labelledby="categories-title">
        <Container>
          <Reveal>
            <h2 id="categories-title" className="text-[2.1rem] leading-[1.08] text-forest sm:text-5xl">
              {t("categoriesTitle")}
            </h2>
            <p className="mt-5 max-w-2xl text-lg text-stone">{t("categoriesBody")}</p>
          </Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c, i) => (
              <Reveal as="li" key={c.id} delay={(i % 3) * 80} className="group overflow-hidden rounded-[1.5rem] bg-paper">
                <div id={`cat-${c.id}`} className="zoom-on-hover relative aspect-[16/11] scroll-mt-28 overflow-hidden">
                  <SiteImage id={c.image} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" />
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className="text-2xl text-forest">{t(`categories.${c.id}.name`)}</h3>
                  <p className="mt-3 leading-relaxed text-stone">{t(`categories.${c.id}.description`)}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>


      <CtaBand title={t("cta.title")} body={t("cta.body")}>
        <ButtonLink href="/profesionales" variant="accent">
          {tc("checkAvailability")}
        </ButtonLink>
        <ButtonLink href="/contacto" variant="outline-light">
          {tc("contactSales")}
        </ButtonLink>
      </CtaBand>
    </>
  );
}
