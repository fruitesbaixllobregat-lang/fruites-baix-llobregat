import { useTranslations } from "next-intl";
import { SiteImage } from "./SiteImage";

export function Panorama({ id }: { id: "facadePreview" | "palletPreview" }) {
  const t = useTranslations("images");
  return (
    <figure className="col-span-full">
      <SiteImage id={id} fill={false} className="h-auto w-full rounded-[1.75rem]"
        sizes={id === "facadePreview" ? "100vw" : "(min-width:1024px) 45vw, 100vw"} />
      <figcaption className="mt-3 text-sm text-stone">{t(id)}</figcaption>
    </figure>
  );
}
