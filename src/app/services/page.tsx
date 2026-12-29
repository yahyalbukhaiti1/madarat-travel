import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { ServiceIcon } from "@/components/ServiceIcon";
import { DEFAULT_SERVICES } from "@/lib/default-data";

export const metadata: Metadata = {
  title: "خدماتنا",
  description:
    "اكتشف خدمات مدارات: الحج والعمرة، تذاكر الطيران، السفريات الخارجية، النقل الداخلي والخارجي، الرحلات السياحية، واستشارات السفر.",
};

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  let services = DEFAULT_SERVICES;
  try {
    const dbServices = await prisma.service.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
    if (dbServices.length > 0) {
      services = dbServices;
    }
  } catch (err) {
    console.warn("ServicesPage DB fallback used:", err);
  }

  return (
    <div>
      <section className="bg-brand-gradient text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-[#F97316] text-sm font-bold">
            خدماتنا
          </span>
          <h1 className="text-3xl sm:text-5xl font-black">
            حلول سفر متكاملة تحت سقف واحد
          </h1>
          <p className="text-blue-100 text-lg max-w-2xl">
            اختر الخدمة المناسبة للاطلاع على تفاصيلها الكاملة وإرسال طلب حجز أو استفسار مباشر.
          </p>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {services.map((service) => (
              <div
                key={service.id}
                className="group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all flex flex-col"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.imageUrl}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-4 right-4 w-12 h-12 rounded-2xl bg-white text-[#0B3B8C] flex items-center justify-center shadow-md">
                    <ServiceIcon name={service.icon} className="w-6 h-6" />
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h2 className="text-xl font-bold text-slate-900 mb-2">
                    {service.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed flex-1 mb-6">
                    {service.shortDesc}
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                    <Link
                      href={`/services/${service.slug}`}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B3B8C] hover:bg-[#072760] text-white text-sm font-bold transition-colors"
                    >
                      <span>عرض التفاصيل</span>
                      <ArrowLeft className="w-4 h-4" />
                    </Link>
                    <Link
                      href={`/booking?service=${encodeURIComponent(service.title)}&serviceId=${service.id}`}
                      className="px-4 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-sm font-bold transition-colors"
                    >
                      اطلب الخدمة
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
