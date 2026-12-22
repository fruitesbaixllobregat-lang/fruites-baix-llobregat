import type { ReactNode } from "react";
import { whatsappUrl } from "@/lib/whatsapp";

export function WhatsAppLink({ text, className, children, label }: { text: string; className?: string; children: ReactNode; label?: string }) {
  return (
    <a href={whatsappUrl(text)} target="_blank" rel="noopener noreferrer" className={className} aria-label={label}>
      {children}
    </a>
  );
}
