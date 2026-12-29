import Link from "next/link";
import { Phone, MessageCircle, Mail, MapPin, Clock, Lock } from "lucide-react";
import { MadaratLogo } from "./MadaratLogo";
import { buildWhatsAppUrl } from "@/lib/format";

interface FooterProps {
  settings: {
    companyName: string;
    companyTag: string;
    description: string;
    phone1: string;
    phone2: string;
    whatsapp: string;
    email: string;
    address: string;
    workingHours: string;
    facebookUrl: string;
    instagramUrl: string;
    twitterUrl: string;
    tiktokUrl: string;
    footerNote: string;
  };
}

export function Footer({ settings }: FooterProps) {
  const waUrl = buildWhatsAppUrl(
    settings.whatsapp || settings.phone1,
    "مرحباً، أود الاستفسار عن خدمات شركة مدارات للسفريات والحج والعمرة."
  );

  const hasSocial =
    settings.facebookUrl ||
    settings.instagramUrl ||
    settings.twitterUrl ||
    settings.tiktokUrl;

  return (
    <footer className="bg-[#072760] text-blue-50 pt-16 pb-8 border-t-4 border-[#F97316]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="space-y-4">
            <MadaratLogo variant="light" />
            <p className="text-sm text-blue-100/85 leading-relaxed">
              {settings.description}
            </p>
            {hasSocial && (
              <div className="flex flex-wrap gap-2 pt-2">
                {settings.facebookUrl && (
                  <a
                    href={settings.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#F97316] text-xs font-semibold transition-colors"
                  >
                    فيسبوك
                  </a>
                )}
                {settings.instagramUrl && (
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#F97316] text-xs font-semibold transition-colors"
                  >
                    إنستغرام
                  </a>
                )}
                {settings.twitterUrl && (
                  <a
                    href={settings.twitterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#F97316] text-xs font-semibold transition-colors"
                  >
                    إكس (تويتر)
                  </a>
                )}
                {settings.tiktokUrl && (
                  <a
                    href={settings.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#F97316] text-xs font-semibold transition-colors"
                  >
                    تيك توك
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F97316]" />
              روابط سريعة
            </h3>
            <ul className="space-y-2.5 text-sm text-blue-100/85">
              <li>
                <Link href="/" className="hover:text-[#F97316] transition-colors">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#F97316] transition-colors">
                  من نحن
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#F97316] transition-colors">
                  خدماتنا
                </Link>
              </li>
              <li>
                <Link href="/packages" className="hover:text-[#F97316] transition-colors">
                  عروض السفر والباقات
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#F97316] transition-colors">
                  معرض الصور
                </Link>
              </li>
              <li>
                <Link href="/booking" className="hover:text-[#F97316] transition-colors">
                  طلب حجز
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F97316] transition-colors">
                  اتصل بنا
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F97316]" />
              أبرز خدماتنا
            </h3>
            <ul className="space-y-2.5 text-sm text-blue-100/85">
              <li>
                <Link href="/services/hajj-umrah" className="hover:text-[#F97316] transition-colors">
                  الحج والعمرة
                </Link>
              </li>
              <li>
                <Link href="/services/flight-tickets" className="hover:text-[#F97316] transition-colors">
                  تذاكر الطيران
                </Link>
              </li>
              <li>
                <Link href="/services/international-travel" className="hover:text-[#F97316] transition-colors">
                  السفريات الخارجية
                </Link>
              </li>
              <li>
                <Link href="/services/transport" className="hover:text-[#F97316] transition-colors">
                  النقل الداخلي والخارجي
                </Link>
              </li>
              <li>
                <Link href="/services/tourism-trips" className="hover:text-[#F97316] transition-colors">
                  الرحلات السياحية
                </Link>
              </li>
              <li>
                <Link href="/services/travel-consultations" className="hover:text-[#F97316] transition-colors">
                  استشارات السفر
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F97316]" />
              تواصل معنا
            </h3>
            <ul className="space-y-3 text-sm text-blue-100/90">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F97316] shrink-0" />
                <a href={`tel:${settings.phone1}`} className="hover:text-white font-semibold" dir="ltr">
                  {settings.phone1}
                </a>
              </li>
              {settings.phone2 && (
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#F97316] shrink-0" />
                  <a href={`tel:${settings.phone2}`} className="hover:text-white font-semibold" dir="ltr">
                    {settings.phone2}
                  </a>
                </li>
              )}
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white font-semibold"
                >
                  تواصل عبر واتساب
                </a>
              </li>
              {settings.email && (
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#F97316] shrink-0" />
                  <a href={`mailto:${settings.email}`} className="hover:text-white">
                    {settings.email}
                  </a>
                </li>
              )}
              {settings.address && (
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                  <span>{settings.address}</span>
                </li>
              )}
              {settings.workingHours && (
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                  <span>{settings.workingHours}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-200/80">
          <p>
            © {new Date().getFullYear()} {settings.footerNote}
          </p>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-blue-200/70 hover:text-white transition-colors"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>لوحة الإدارة</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
