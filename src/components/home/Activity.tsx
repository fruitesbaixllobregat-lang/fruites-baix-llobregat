import { useLocale } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { Container } from "../ui/Container";

type Activity = {
  caption: Record<Locale, string>;
} & (
  | { kind: "video"; src: string; poster: string; captions: Record<Locale, string> }
  | { kind: "social"; url: string }
);

// Material propio autorizado. Las fotos se registran en data/images.ts.
const activity: Activity[] = [];

export function ActivityMedia() {
  const locale = useLocale() as Locale;
  if (!activity.length) return null;
  return (
    <Container className="grid gap-8 py-12 md:grid-cols-2">
      {activity.map(item => item.kind === "video" ? (
        <figure key={item.src}>
          <video className="w-full rounded-3xl" controls playsInline preload="none" poster={item.poster} src={item.src}>
            <track default kind="captions" srcLang={locale} src={item.captions[locale]} />
          </video>
          <figcaption className="mt-3">{item.caption[locale]}</figcaption>
        </figure>
      ) : (
        <a key={item.url} className="link-underline text-forest" href={item.url}>{item.caption[locale]}</a>
      ))}
    </Container>
  );
}
