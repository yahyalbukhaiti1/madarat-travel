"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/format";

export function WhatsAppFloat({ whatsapp = "967784121777" }: { whatsapp?: string }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  const url = buildWhatsAppUrl(
    whatsapp,
    "مرحباً، أود الاستفسار عن خدمات شركة مدارات للسفريات والحج والعمرة."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل معنا عبر واتساب"
      className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-3 shadow-lg shadow-emerald-600/30 transition-all hover:scale-105"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline text-sm font-bold">واتساب</span>
    </a>
  );
}
