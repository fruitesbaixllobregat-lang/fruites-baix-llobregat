import { getTranslations } from "next-intl/server";
import { company } from "@/data/company";
import { buttonClass } from "../ui/Button";
import { ChatIcon, MailIcon, PhoneIcon } from "../ui/Icons";
import { WhatsAppLink } from "./WhatsAppLink";

/** Contacto directo: WhatsApp (con el mensaje empezado), teléfono y email. */
export async function ContactPanel({ type }: { type: "general" | "buyer" | "supplier" }) {
  const t = await getTranslations("direct");
  const tc = await getTranslations("common");
  const message = t(`message.${type}`);
  const row = "flex min-h-16 items-center gap-4 border-t border-forest/15 py-4 text-lg text-forest hover:underline";
  return (
    <div className="rounded-[1.75rem] bg-paper p-7 sm:p-10">
      <p className="text-lg leading-relaxed text-stone">{t("body")}</p>
      <WhatsAppLink text={message} className={buttonClass("primary", "mt-7 w-full !min-h-16 !text-lg")}>
        <ChatIcon className="size-6" /> {t("write")}
      </WhatsAppLink>
      <div className="mt-8 border-b border-forest/15">
        {[company.phone, company.mobile].map((phone) => (
          <a key={phone.href} href={phone.href} className={row}>
            <PhoneIcon className="size-5 shrink-0 text-ochre-ink" />
            <span className="sr-only">{tc("phone")}:</span> {phone.display}
          </a>
        ))}
        <a href={`mailto:${company.email}?body=${encodeURIComponent(message)}`} className={`${row} break-all`}>
          <MailIcon className="size-5 shrink-0 text-ochre-ink" />
          <span className="sr-only">{tc("email")}:</span> {company.email}
        </a>
      </div>
    </div>
  );
}
