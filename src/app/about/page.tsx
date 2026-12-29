import Link from "next/link";
import type { Metadata } from "next";
import { Eye, Target, HeartHandshake, ShieldCheck, Compass, CalendarCheck } from "lucide-react";
import { getSiteSettings } from "@/lib/settings";

export const metadata: Metadata = {
  title: "من نحن",
  description: "تعرف على شركة مدارات للسفريات وخدمات الحج والعمرة، رؤيتنا، رسالتنا، أهدافنا، وقيمنا.",
};

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <div>
      {/* Page Header */}
      <section className="relative bg-brand-gradient text-white py-16 sm:py-20 overflow-hidden">
        <img
          src="/images/office/logo-wall.jpg"
          alt="شعار مدارات"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-[#F97316] text-sm font-bold">
              من نحن
            </span>
            <h1 className="text-3xl sm:text-5xl font-black leading-tight">
              {settings.companyName} {settings.companyTag}
            </h1>
            <p className="text-blue-100 text-lg leading-relaxed">
              {settings.description}
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-[#0B3B8C]/10 text-[#0B3B8C] flex items-center justify-center">
                <Eye className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-extrabold text-[#0B3B8C]">رؤيتنا</h2>
              <p className="text-slate-600 leading-relaxed">
                أن نكون خياراً موثوقاً ومفضلاً في مجال السفريات وخدمات الحج والعمرة، من خلال تقديم تجربة سفر منظمة وواضحة تضع راحة العميل واطمئنانه في مقدمة الأولويات.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-[#F97316]/10 text-[#F97316] flex items-center justify-center">
                <Target className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-extrabold text-[#0B3B8C]">رسالتنا</h2>
              <p className="text-slate-600 leading-relaxed">
                تيسير إجراءات السفر وخدمات الحج والعمرة وإصدار التذاكر والنقل وتنظيم الرحلات السياحية بأسلوب احترافي يجمع بين حسن التنظيم، وسهولة التواصل، والالتزام بالشفافية.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values & Goals */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-sm font-bold text-[#F97316]">قيمنا ومبادئنا</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B3B8C]">
              الأسس التي نعمل بها
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              {
                icon: ShieldCheck,
                title: "المصداقية والشفافية",
                desc: "نوضح تفاصيل الخدمات والمتطلبات والخيارات المتاحة بوضوح دون مبالغات أو وعود غير دقيقة.",
              },
              {
                icon: HeartHandshake,
                title: "العناية بضيوف الرحمن والعملاء",
                desc: "نهتم بكل عميل باعتبار رحلته مسؤولية وأمانة، ونسعى لتقديم متابعة مريحة ودقيقة.",
              },
              {
                icon: Compass,
                title: "الاحترافية في التنظيم",
                desc: "نعمل بخطوات واضحة لتنسيق المواعيد والحجوزات والتنقلات بما يضمن سلاسة الرحلة.",
              },
            ].map((val) => (
              <div
                key={val.title}
                className="rounded-3xl p-7 bg-slate-50 border border-slate-200/80 space-y-3"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#0B3B8C] text-white flex items-center justify-center">
                  <val.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">{val.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold shadow-md transition-colors"
            >
              <CalendarCheck className="w-5 h-5" />
              <span>ابدأ طلب الحجز الآن</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
