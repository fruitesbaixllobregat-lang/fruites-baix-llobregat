import { company } from "@/data/company";

/**
 * Enlace a WhatsApp con el mensaje ya escrito.
 * Mientras no haya número (company.whatsapp = null), WhatsApp se abre y pide elegir contacto:
 * sirve para enseñar la web, pero `npm run build` no deja publicarla en producción así.
 */
export const whatsappUrl = (text: string) => `https://wa.me/${company.whatsapp ?? ""}?text=${encodeURIComponent(text)}`;
