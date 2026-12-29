"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, CalendarCheck } from "lucide-react";
import { MadaratLogo } from "./MadaratLogo";

const NAV_LINKS = [
  { href: "/", label: "الرئيسية" },
  { href: "/about", label: "من نحن" },
  { href: "/services", label: "خدماتنا" },
  { href: "/packages", label: "عروض السفر" },
  { href: "/gallery", label: "معرض الصور" },
  { href: "/contact", label: "اتصل بنا" },
];

export function Navbar({ phone1 = "784121777" }: { phone1?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200/80"
          : "bg-white border-b border-slate-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand */}
          <Link href="/" className="shrink-0 focus:outline-none">
            <MadaratLogo variant="dark" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="التنقل الرئيسي">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-[#0B3B8C]/10 text-[#0B3B8C]"
                      : "text-slate-700 hover:text-[#0B3B8C] hover:bg-slate-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${phone1}`}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-bold text-[#0B3B8C] hover:bg-blue-50 transition-colors"
              dir="ltr"
            >
              <Phone className="w-4 h-4 text-[#F97316]" />
              <span>{phone1}</span>
            </a>
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-sm font-bold shadow-sm shadow-orange-500/25 transition-all hover:-translate-y-0.5"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>احجز الآن</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50"
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={open}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="lg:hidden border-t border-slate-100 bg-white shadow-xl">
          <div className="px-4 py-4 space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                    isActive
                      ? "bg-[#0B3B8C]/10 text-[#0B3B8C]"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-3 mt-3 border-t border-slate-100 flex flex-col gap-2">
              <a
                href={`tel:${phone1}`}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-200 text-[#0B3B8C] font-bold"
                dir="ltr"
              >
                <Phone className="w-4 h-4 text-[#F97316]" />
                <span>{phone1}</span>
              </a>
              <Link
                href="/booking"
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#F97316] text-white font-bold shadow-sm"
              >
                <CalendarCheck className="w-5 h-5" />
                <span>احجز الآن</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
