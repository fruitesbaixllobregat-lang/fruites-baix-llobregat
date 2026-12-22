import { useTranslations } from "next-intl";
import { Container } from "../ui/Container";
import { buttonClass } from "../ui/Button";
import { WhatsAppLink } from "./WhatsAppLink";

export function DailyList() {
  const t = useTranslations("trade");
  return (
    <div className="bg-forest py-8 text-ivory">
      <Container className="flex flex-wrap items-center justify-between gap-5">
        <p className="max-w-xl text-xl">{t("daily")}</p>
        <WhatsAppLink text={t("message")} className={buttonClass("accent")}>{t("request")}</WhatsAppLink>
      </Container>
    </div>
  );
}
