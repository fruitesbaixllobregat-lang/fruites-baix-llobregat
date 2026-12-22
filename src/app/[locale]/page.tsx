import { ActivityMedia } from "@/components/home/Activity";
import { DailyList } from "@/components/contact/DailyList";
import {
  HomeBuyers,
  HomeContact,
  HomeExperience,
  HomeFeatured,
  HomeHero,
  HomeIntro,
  HomeMercabarna,
  HomeOrigin,
  HomeProducers,
  HomeSuppliersInvite,
} from "@/components/home/HomeSections";
import { TodayProducts } from "@/components/products/TodayProducts";
import { type LocaleParams, resolveLocale } from "@/lib/page";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams) {
  return buildMetadata(await resolveLocale(params), "/");
}

export default async function HomePage({ params }: LocaleParams) {
  await resolveLocale(params);
  return (
    <>
      <HomeHero />
      <DailyList />
      <TodayProducts variant="home" />
      <HomeIntro />
      <HomeFeatured />
      <HomeOrigin />
      <HomeBuyers />
      <HomeExperience />
      <HomeMercabarna />
      <ActivityMedia />
      <HomeProducers />
      <HomeSuppliersInvite />
      <HomeContact />
    </>
  );
}
