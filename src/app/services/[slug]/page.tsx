import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarCheck, CheckCircle2, MessageCircle } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";
import { buildWhatsAppUrl, parseJsonArray } from "@/lib/format";
import { ServiceIcon } from "@/components/ServiceIcon";
import { DEFAULT_SERVICES } from "@/lib/default-data";

export const dynamic = "force-dynamic";

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const settings = await getSiteSettings();

  let service = null;
  try {
    service = await prisma.service.findUnique({ where: { slug } });
  } catch (err) {
    console.warn("ServiceDetailPage DB fallback used:", err);
  }

  if (!service) {
    service = DEFAULT_SERVICES.find((s) => s.slug === slug) ?? null;
  }

  if (!service || !service.isActive) {
    notFound();
  }

  const features = parseJsonArray(service.features);
  const waUrl = buildWhatsAppUrl(
    settings.whatsapp || settings.phone1,
    `مرحباً، أود الاستفسار عن خدمة: ${service.title}`
  );

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Banner */}
      <section className="relative h-72 sm:h-96 overflow-hidden flex items-end">
        <img
          src={service.imageUrl}
          alt={service.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#072760]/95 via-[#072760]/55 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full text-white">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm text-blue-100 hover:text-white mb-4"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة إلى الخدمات</span>
          </Link>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#F97316] text-white flex items-center justify-center shadow-lg shrink-0">
              <ServiceIcon name={service.icon} className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-black">{service.title}</h1>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white rounded-3xl p-7 sm:p-10 border border-slate-200 shadow-sm space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold text-[#0B3B8C] mb-3">
                  نبذة عن الخدمة
                </h2>
                <p className="text-slate-700 leading-8 text-base whitespace-pre-line">
                  {service.description}
                </p>
              </div>

              {features.length > 0 && (
                <div className="pt-6 border-t border-slate-100">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    ما تشمله هذه الخدمة
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {features.map((feat, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-100"
                      >
                        <CheckCircle2 className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" />
                        <span className="text-sm font-medium text-slate-800">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Sidebar CTA */}
            <aside className="space-y-6">
              <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm space-y-5 sticky top-24">
                <h3 className="text-xl font-extrabold text-[#0B3B8C]">
                  اطلب هذه الخدمة الآن
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  أرسل بيانات رحلتك المبدئية وسيتواصل معك فريق مدارات لتوضيح التفاصيل والخيارات المتاحة.
                </p>
                <div className="flex flex-col gap-3">
                  <Link
                    href={`/booking?service=${encodeURIComponent(service.title)}&serviceId=${service.id}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold shadow-md transition-colors"
                  >
                    <CalendarCheck className="w-5 h-5" />
                    <span>تقديم طلب حجز</span>
                  </Link>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>استفسر عبر واتساب</span>
                  </a>
                </div>
                <p className="text-xs text-slate-500 pt-2 border-t border-slate-100 leading-relaxed">
                  ملاحظة: تقديم الطلب لا يُعد تأكيداً فورياً للتذكرة أو الرحلة، بل يتبع ذلك تواصل وتأكيد مباشر من فريق الشركة.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
