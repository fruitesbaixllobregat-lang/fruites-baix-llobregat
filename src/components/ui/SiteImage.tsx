import Image from "next/image";
import { useTranslations } from "next-intl";
import { type ImageId, images } from "@/data/images";

type Props = {
  id: ImageId;
  className?: string;
  sizes: string;
  priority?: boolean;
  fill?: boolean;
  /** Texto alternativo explícito; por defecto, messages → images.<id>. Usar "" si es decorativa. */
  alt?: string;
};

/** Imagen del registro centralizado (src/data/images.ts) con alt localizado. */
export function SiteImage({ id, className, sizes, priority, fill = true, alt }: Props) {
  const t = useTranslations("images");
  const img = images[id];
  const altText = alt ?? t(id);
  // Los fotogramas de 512 px ya están comprimidos en WebP.
  const preserveFrame = id === "palletRows" || id === "leafCrates";
  if (fill) {
    return (
      <Image
        src={img.src}
        unoptimized={preserveFrame}
        alt={altText}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${className ?? ""}`}
      />
    );
  }
  return (
    <Image
      src={img.src}
      unoptimized={preserveFrame}
      alt={altText}
      width={img.width}
      height={img.height}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}
