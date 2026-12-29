import Link from "next/link";
import type { Metadata } from "next";
import { MapPin, Clock, CheckCircle2, CalendarCheck, MessageCircle } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";
import { buildWhatsAppUrl, parseJsonArray } from "@/lib/format";

export const metadata: Metadata = {
  title: "عروض السفر والباقات",
  description: "تصفح باقات وعروض الحج والعمرة والرحلات السياحية من شركة مدارات.",
};

export const dynamic = "force-dynamic";

export default async function PackagesPage() {
  const settings = await getSiteSettings();
  let packages: Awaited<ReturnType<typeof prisma.package.findMany>> = [];
  try {
    packages = await prisma.package.findMany({
      where: { isActive: true },
      orderBy: [{ isFeatured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
    });
  } catch (err) {
    console.warn("PackagesPage DB fallback used:", err);
  }

  return (
    <div>
      <section className="bg-brand-gradient text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-[#F97316] text-sm font-bold">
            العروض والباقات
          </span>
          <h1 className="text-3xl sm:text-5xl font-black">عروض السفر والحج والعمرة</h1>
          <p className="text-blue-100 text-lg max-w-2xl">
            باقات قابلة للتخصيص وفق موعد سفرك وعدد المسافرين. تواصل معنا للاستفسار عن التفاصيل والأسعار الحالية.
          </p>
        </div>
      </section>

      <section className="py-16 bg-slate-50 min-h-[50vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {packages.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center max-w-xl mx-auto">
              <p className="text-slate-600">
                لا توجد باقات متاحة حالياً. يمكنك التواصل معنا مباشرة لتصميم رحلة مخصصة لك.
              </p>
              <Link
                href="/booking"
                className="mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F97316] text-white font-bold"
              >
                طلب رحلة مخصصة
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {packages.map((pkg) => {
                const inclusions = parseJsonArray(pkg.inclusions);
                const waUrl = buildWhatsAppUrl(
                  settings.whatsapp || settings.phone1,
                  `مرحباً، أود الاستفسار عن باقة: ${pkg.title}`
                );
                return (
                  <div
                    key={pkg.id}
                    className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all flex flex-col"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={pkg.imageUrl}
                        alt={pkg.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 right-4 flex gap-2">
                        <span className="px-3 py-1 rounded-full bg-[#0B3B8C]/90 text-white text-xs font-bold">
                          {pkg.category}
                        </span>
                        {pkg.isFeatured && (
                          <span className="px-3 py-1 rounded-full bg-[#F97316] text-white text-xs font-bold">
                            مميز
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col space-y-4">
                      <div>
                        <h2 className="text-xl font-bold text-slate-900 mb-2">
                          {pkg.title}
                        </h2>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {pkg.summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-3 text-xs font-semibold text-slate-600">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100">
                          <MapPin className="w-3.5 h-3.5 text-[#F97316]" />
                          {pkg.destination}
                        </span>
                        {pkg.duration && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100">
                            <Clock className="w-3.5 h-3.5 text-[#0B3B8C]" />
                            {pkg.duration}
                          </span>
                        )}
                      </div>

                      {inclusions.length > 0 && (
                        <ul className="space-y-1.5 pt-2">
                          {inclusions.slice(0, 4).map((inc, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                              <CheckCircle2 className="w-4 h-4 text-[#F97316] shrink-0" />
                              <span>{inc}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="mt-auto pt-4 border-t border-slate-100 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-slate-500 font-semibold">السعر</span>
                          {pkg.price !== null ? (
                            <span className="text-xl font-extrabold text-[#0B3B8C]">
                              {pkg.price.toLocaleString("en-US")} {pkg.currency}
                            </span>
                          ) : (
                            <span className="text-sm font-bold text-[#F97316]">
                              يُحدد عند الاستفسار
                            </span>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <Link
                            href={`/booking?service=${encodeURIComponent(pkg.title)}&packageId=${pkg.id}`}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B3B8C] hover:bg-[#072760] text-white text-sm font-bold transition-colors"
                          >
                            <CalendarCheck className="w-4 h-4" />
                            <span>طلب الحجز</span>
                          </Link>
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="استفسار عبر واتساب"
                            className="px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white inline-flex items-center justify-center transition-colors"
                          >
                            <MessageCircle className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
