import { MessageCircleMore } from "lucide-react";

export function FloatingWhatsApp() {
  const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923001234567";

  return (
    <a
      href={`https://wa.me/${phoneNumber}`}
      target="_blank"
      rel="noreferrer"
      className="fixed right-5 bottom-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition-transform hover:scale-105"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircleMore className="h-7 w-7" />
    </a>
  );
}
