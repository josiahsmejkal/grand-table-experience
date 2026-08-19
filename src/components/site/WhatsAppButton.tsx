import { MessageCircle } from "lucide-react";
import { site } from "@/data/site";

export function WhatsAppButton() {
  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    "Hello Luxor, I would like to enquire about a reservation.",
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Luxor on WhatsApp"
      className="fixed right-5 bottom-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-gold-soft to-gold text-primary-foreground shadow-[var(--shadow-luxe)] transition-transform duration-500 hover:scale-110"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}
