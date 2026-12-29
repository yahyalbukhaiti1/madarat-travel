import type { Metadata } from "next";
import { Phone, MessageCircle, ShieldCheck } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";
import { BookingForm } from "@/components/BookingForm";
import { buildWhatsAppUrl } from "@/lib/format";
import { DEFAULT_SERVICES } from "@/lib/default-data";

export const metadata: Metadata = {
  title: "طلب حجز",
  description: "أرسل طلب حجز أو استفسار لخدمات الحج والعمرة وتذاكر الطيران والنقل والسياحة.",
};

export const dynamic = "force-dynamic";

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; serviceId?: string; packageId?: string }>;
}) {
  const params = await searchParams;
  const settings = await getSiteSettings();
  let services: { id: string; title: string }[] = [];
  try {
    services = await prisma.service.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: "asc" }],
      select: { id: true, title: true },
    });
  } catch (err) {
    console.warn("BookingPage DB fallback used:", err);
  }
  if (services.length === 0) {
    services = DEFAULT_SERVICES.map((s) => ({ id: s.id, title: s.title }));
  }

  const waUrl = buildWhatsAppUrl(
    settings.whatsapp || settings.phone1,
    "مرحباً، أود الاستفسار عن حجز رحلة مع شركة مدارات."
  );

  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="bg-brand-gradient text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-[#F97316] text-sm font-bold">
            نظام طلب الحجز
          </span>
          <h1 className="text-3xl sm:text-5xl font-black">أرسل طلب حجزك الآن</h1>
          <p className="text-blue-100 text-lg max-w-2xl">
            املأ النموذج أدناه بالبيانات المبدئية لرحلتك، وسيقوم فريقنا بمراجعة الطلب والتواصل معك.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <BookingForm
                services={services}
                defaultService={params.service}
                defaultServiceId={params.serviceId}
                defaultPackageId={params.packageId}
                whatsapp={settings.whatsapp || settings.phone1}
              />
            </div>

            <aside className="space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200 p-7 shadow-sm space-y-4">
                <h2 className="text-xl font-extrabold text-[#0B3B8C]">تواصل مباشر</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  هل تفضل الاستفسار المباشر قبل إرسال الطلب؟ تواصل معنا عبر الأرقام الرسمية أو واتساب.
                </p>
                <div className="space-y-2.5 pt-2">
                  <a
                    href={`tel:${settings.phone1}`}
                    dir="ltr"
                    className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-200 hover:bg-blue-50 text-[#0B3B8C] font-bold transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#F97316]" />
                    <span>{settings.phone1}</span>
                  </a>
                  {settings.phone2 && (
                    <a
                      href={`tel:${settings.phone2}`}
                      dir="ltr"
                      className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-200 hover:bg-blue-50 text-[#0B3B8C] font-bold transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#F97316]" />
                      <span>{settings.phone2}</span>
                    </a>
                  )}
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>محادثة واتساب</span>
                  </a>
                </div>
              </div>

              <div className="bg-[#0B3B8C] text-white rounded-3xl p-7 space-y-3">
                <ShieldCheck className="w-8 h-8 text-[#F97316]" />
                <h3 className="text-lg font-bold">كيف نتابع طلبك؟</h3>
                <ol className="text-sm text-blue-100 space-y-2 list-decimal list-inside leading-relaxed">
                  <li>يتم حفظ طلبك برقم مرجعي خاص.</li>
                  <li>يراجعه فريق مدارات للتحقق من الخيارات المتاحة.</li>
                  <li>نتواصل معك لتأكيد التفاصيل والسعر والموعد.</li>
                </ol>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
