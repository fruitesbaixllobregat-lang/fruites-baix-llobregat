import { getTranslations } from "next-intl/server";
import { company } from "@/data/company";
import { ChatIcon, PhoneIcon } from "../ui/Icons";
import { WhatsAppLink } from "./WhatsAppLink";

/** Siempre a mano: barra inferior en el móvil y botón flotante de WhatsApp en escritorio. */
export async function ContactBar() {
  const t = await getTranslations("direct");
  const message = t("message.general");
  return (
    <>
      <div className="sticky bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-forest/10 bg-ivory/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md md:hidden">
        <a href={company.phone.href} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-forest/30 font-medium text-forest">
          <PhoneIcon /> {t("call")}
        </a>
        <WhatsAppLink text={message} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-forest font-medium text-ivory">
          <ChatIcon /> WhatsApp
        </WhatsAppLink>
      </div>
      <WhatsAppLink
        text={message}
        className="fixed bottom-6 right-6 z-30 hidden min-h-14 items-center gap-3 rounded-full border border-ivory/25 bg-forest px-6 font-medium text-ivory shadow-[0_12px_32px_-12px_rgba(16,41,31,0.7)] transition-colors hover:bg-forest-deep md:inline-flex"
      >
        <ChatIcon /> WhatsApp
      </WhatsAppLink>
    </>
  );
}
