import Link from "next/link";
import {
  ArrowLeft,
  CalendarCheck,
  CheckCircle2,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Headphones,
  Clock,
  Star,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";
import { ServiceIcon } from "@/components/ServiceIcon";
import { buildWhatsAppUrl } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const settings = await getSiteSettings();
  let services: Awaited<ReturnType<typeof prisma.service.findMany>> = [];
  let packages: Awaited<ReturnType<typeof prisma.package.findMany>> = [];
  let testimonials: Awaited<ReturnType<typeof prisma.testimonial.findMany>> = [];

  try {
    [services, packages, testimonials] = await Promise.all([
      prisma.service.findMany({
        where: { isActive: true },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
        take: 6,
      }),
      prisma.package.findMany({
        where: { isActive: true },
        orderBy: [{ isFeatured: "desc" }, { sortOrder: "asc" }],
        take: 3,
      }),
      prisma.testimonial.findMany({
        where: { isActive: true },
        orderBy: { createdAt: "desc" },
        take: 6,
      }),
    ]);
  } catch (err) {
    console.warn("HomePage DB fallback used:", err);
  }

  if (services.length === 0) {
    services = [
      {
        id: "hajj-umrah",
        slug: "hajj-umrah",
        title: "الحج والعمرة",
        shortDesc: "تنظيم متكامل لرحلات الحج والعمرة مع المتابعة والتوجيه الميداني لراحة ضيوف الرحمن.",
        description: "",
        icon: "landmark",
        imageUrl: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1200&q=85",
        features: "[]",
        isActive: true,
        sortOrder: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "flight-tickets",
        slug: "flight-tickets",
        title: "تذاكر الطيران",
        shortDesc: "خدمات حجز وإصدار تذاكر الطيران للرحلات الداخلية والدولية بخيارات متعددة ومرنة.",
        description: "",
        icon: "plane",
        imageUrl: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=85",
        features: "[]",
        isActive: true,
        sortOrder: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "international-travel",
        slug: "international-travel",
        title: "السفريات الخارجية",
        shortDesc: "تنظيم رحلات السفر الدولية وتجهيز المتطلبات الأساسية لرحلة سلسة ومنظمة.",
        description: "",
        icon: "globe",
        imageUrl: "/images/office/interior-map.jpg",
        features: "[]",
        isActive: true,
        sortOrder: 3,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "transport",
        slug: "transport",
        title: "النقل الداخلي والخارجي",
        shortDesc: "خدمات نقل ومواصلات مريحة وآمنة عبر حافلات وسيارات مجهزة للرحلات والمسارات المختلفة.",
        description: "",
        icon: "bus",
        imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=85",
        features: "[]",
        isActive: true,
        sortOrder: 4,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "tourism-trips",
        slug: "tourism-trips",
        title: "الرحلات السياحية",
        shortDesc: "تجهيز برامج سياحية متوازنة تناسب العائلات والأفراد لقضاء أوقات ممتعة ومميزة.",
        description: "",
        icon: "palmtree",
        imageUrl: "/images/office/lounge.jpg",
        features: "[]",
        isActive: true,
        sortOrder: 5,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "travel-consultations",
        slug: "travel-consultations",
        title: "خدمات السفر والاستشارات",
        shortDesc: "إرشادات وتوصيات عملية حول التخطيط للسفر والمتطلبات العامة والوجهات المناسبة.",
        description: "",
        icon: "headphones",
        imageUrl: "/images/office/reception.jpg",
        features: "[]",
        isActive: true,
        sortOrder: 6,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
  }

  const waUrl = buildWhatsAppUrl(
    settings.whatsapp || settings.phone1,
    "مرحباً، أود الاستفسار وطلب حجز مع شركة مدارات للسفريات والحج والعمرة."
  );

  return (
    <div className="overflow-x-clip">
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative min-h-[600px] lg:min-h-[680px] flex items-center text-white overflow-hidden">
        {/* Background Image */}
        <img
          src="/images/office/storefront.jpg"
          alt="واجهة مكتب مدارات للسفريات وخدمات الحج والعمرة"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Royal Blue Atmospheric Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(120deg, rgba(7,39,96,0.92) 0%, rgba(11,59,140,0.82) 55%, rgba(7,39,96,0.68) 100%)",
          }}
        />
        {/* Subtle decorative glow */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#F97316]/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-3xl space-y-7">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-dark text-sm font-semibold text-blue-50">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F97316] animate-pulse" />
              <span>{settings.companyName} {settings.companyTag}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.18] tracking-tight">
              رحلتك تبدأ بثقة،
              <span className="block text-[#F97316] mt-2">
                ووجهتك تُدار باحترافية
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-blue-50/90 leading-relaxed max-w-2xl">
              {settings.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/booking"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-base shadow-lg shadow-orange-600/30 transition-all hover:-translate-y-0.5"
              >
                <CalendarCheck className="w-5 h-5" />
                <span>احجز الآن</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white font-bold text-base transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                <span>تواصل معنا</span>
              </Link>
            </div>

            {/* Official Phone Strip */}
            <div className="pt-4 flex flex-wrap items-center gap-3 text-sm text-blue-100">
              <span className="font-semibold text-white/90">أرقام التواصل المباشر:</span>
              <a
                href={`tel:${settings.phone1}`}
                dir="ltr"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 font-bold transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#F97316]" />
                {settings.phone1}
              </a>
              {settings.phone2 && (
                <a
                  href={`tel:${settings.phone2}`}
                  dir="ltr"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 font-bold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#F97316]" />
                  {settings.phone2}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CORE SERVICES ==================== */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 text-sm font-bold text-[#F97316]">
                <Sparkles className="w-4 h-4" />
                خدماتنا المتكاملة
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B3B8C]">
                كل ما تحتاجه لرحلة منظمة ومريحة
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0B3B8C] hover:text-[#F97316] transition-colors"
            >
              <span>عرض جميع الخدمات</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {services.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="group bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="relative h-52 overflow-hidden bg-slate-100">
                  <img
                    src={service.imageUrl}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#072760]/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 right-4 w-12 h-12 rounded-2xl bg-white/95 text-[#0B3B8C] flex items-center justify-center shadow-md group-hover:bg-[#F97316] group-hover:text-white transition-colors">
                    <ServiceIcon name={service.icon} className="w-6 h-6" />
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#0B3B8C] transition-colors mb-2">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed flex-1">
                    {service.shortDesc}
                  </p>
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-bold text-[#0B3B8C]">
                    <span>تفاصيل الخدمة</span>
                    <ArrowLeft className="w-4 h-4 text-[#F97316] group-hover:-translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== FEATURED PACKAGES ==================== */}
      {packages.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-2 text-sm font-bold text-[#F97316]">
                  <Sparkles className="w-4 h-4" />
                  العروض والباقات
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B3B8C]">
                  باقات سفر وحج وعمرة مختارة
                </h2>
              </div>
              <Link
                href="/packages"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0B3B8C] hover:text-[#F97316] transition-colors"
              >
                <span>تصفح جميع العروض</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {packages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="bg-slate-50 rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-lg transition-all flex flex-col"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={pkg.imageUrl}
                      alt={pkg.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#0B3B8C]/90 text-white text-xs font-bold backdrop-blur-sm">
                      {pkg.category}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-slate-900 mb-2">
                      {pkg.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">
                      {pkg.summary}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-200/80">
                      <div>
                        <span className="text-xs text-slate-500 block">التكلفة</span>
                        {pkg.price !== null ? (
                          <span className="text-lg font-extrabold text-[#0B3B8C]">
                            {pkg.price.toLocaleString("en-US")} {pkg.currency}
                          </span>
                        ) : (
                          <span className="text-sm font-bold text-[#F97316]">
                            حسب الاستفسار والتخصيص
                          </span>
                        )}
                      </div>
                      <Link
                        href={`/booking?service=${encodeURIComponent(pkg.title)}&packageId=${pkg.id}`}
                        className="px-4 py-2.5 rounded-xl bg-[#0B3B8C] hover:bg-[#072760] text-white text-sm font-bold transition-colors"
                      >
                        اطلب الباقة
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ==================== WHY CHOOSE MADARAT ==================== */}
      <section className="py-20 bg-brand-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-[#F97316] text-sm font-bold">
              لماذا تختار مدارات؟
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold">
              التزامنا بالوضوح والراحة في كل خطوة
            </h2>
            <p className="text-blue-100/90 text-base">
              نركز على تنظيم تفاصيل رحلتك بعناية لنمنحك تجربة سفر سلسة ومطمئنة من أول استفسار حتى العودة.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: "موثوقية ووضوح",
                desc: "نوضح لك كافة التفاصيل والخيارات المتاحة بشفافية كاملة قبل إتمام أي إجراء.",
              },
              {
                icon: CheckCircle2,
                title: "تنظيم متكامل",
                desc: "نجمع لك خدمات الحج والعمرة والطيران والنقل والسياحة في منصة واحدة.",
              },
              {
                icon: Headphones,
                title: "متابعة ودعم مستمر",
                desc: "فريقنا جاهز للرد على استفساراتك وتقديم التوجيه المناسب عبر الهاتف وواتساب.",
              },
              {
                icon: Clock,
                title: "مرونة في التخطيط",
                desc: "نساعدك في اختيار المواعيد والوجهات الأنسب لجدولك واحتياجاتك الخاصة.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-3xl p-6 bg-white/10 border border-white/15 backdrop-blur-sm hover:bg-white/15 transition-colors"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#F97316] text-white flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-blue-100/85 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CLIENT REVIEWS (NO FAKE REVIEWS) ==================== */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="text-sm font-bold text-[#F97316]">آراء العملاء</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B3B8C]">
              ثقة عملائنا هي أساس نجاحنا
            </h2>
          </div>

          {testimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm"
                >
                  <div className="flex gap-1 mb-3 text-[#F97316]">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-slate-700 text-sm leading-relaxed mb-4">
                    &ldquo;{t.comment}&rdquo;
                  </p>
                  <div className="pt-3 border-t border-slate-100">
                    <div className="font-bold text-slate-900 text-sm">{t.clientName}</div>
                    {t.service && (
                      <div className="text-xs text-slate-500">{t.service}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-200 p-8 text-center shadow-sm">
              <p className="text-slate-600 leading-relaxed mb-5">
                نلتزم في مدارات بعرض آراء وتجارب عملائنا الحقيقية فقط بعد التحقق منها. يمكنك مشاركتنا رأيك بعد تجربتك معنا عبر التواصل المباشر.
              </p>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>شاركنا تجربتك عبر واتساب</span>
              </a>
            </div>
          )}
        </div>
      </section>

      {/* ==================== BOTTOM CTA ==================== */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-gradient-to-l from-[#0B3B8C] to-[#072760] p-8 sm:p-12 lg:p-14 text-white flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl">
            <div className="space-y-3 text-center lg:text-right max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                جاهز للتخطيط لرحلتك القادمة؟
              </h2>
              <p className="text-blue-100 text-base leading-relaxed">
                أرسل طلب الحجز أو الاستفسار الآن، وسيقوم فريقنا بالتواصل معك لتأكيد التفاصيل والخيارات المناسبة لك.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold shadow-lg transition-all"
              >
                <CalendarCheck className="w-5 h-5" />
                <span>أرسل طلب حجز</span>
              </Link>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                <span>محادثة واتساب</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
