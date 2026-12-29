import type { Metadata } from "next";
import { Phone, MessageCircle, Mail, MapPin, Clock } from "lucide-react";
import { getSiteSettings } from "@/lib/settings";
import { ContactForm } from "@/components/ContactForm";
import { buildWhatsAppUrl } from "@/lib/format";

export const metadata: Metadata = {
  title: "اتصل بنا",
  description: "تواصل مع شركة مدارات للسفريات وخدمات الحج والعمرة عبر الهاتف أو واتساب أو نموذج التواصل.",
};

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const waUrl = buildWhatsAppUrl(
    settings.whatsapp || settings.phone1,
    "مرحباً، أود التواصل مع شركة مدارات للسفريات والحج والعمرة."
  );

  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="bg-brand-gradient text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-[#F97316] text-sm font-bold">
            اتصل بنا
          </span>
          <h1 className="text-3xl sm:text-5xl font-black">يسعدنا تواصلك معنا</h1>
          <p className="text-blue-100 text-lg max-w-2xl">
            فريقنا جاهز للإجابة عن استفساراتك حول الحج والعمرة وتذاكر الطيران والنقل والرحلات السياحية.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-5">
              <div className="bg-white rounded-3xl border border-slate-200 p-7 shadow-sm space-y-5">
                <h2 className="text-xl font-extrabold text-[#0B3B8C]">بيانات التواصل</h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0B3B8C] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-900">أرقام الهواتف</div>
                      <div className="flex flex-col gap-1 mt-1" dir="ltr">
                        <a href={`tel:${settings.phone1}`} className="text-[#0B3B8C] font-semibold hover:underline text-right">
                          {settings.phone1}
                        </a>
                        {settings.phone2 && (
                          <a href={`tel:${settings.phone2}`} className="text-[#0B3B8C] font-semibold hover:underline text-right">
                            {settings.phone2}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {settings.email && (
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0B3B8C] flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900">البريد الإلكتروني</div>
                        <a href={`mailto:${settings.email}`} className="text-slate-600 hover:text-[#0B3B8C]">
                          {settings.email}
                        </a>
                      </div>
                    </div>
                  )}

                  {settings.address && (
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#F97316] flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900">العنوان</div>
                        <p className="text-slate-600">{settings.address}</p>
                      </div>
                    </div>
                  )}

                  {settings.workingHours && (
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#F97316] flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900">أوقات العمل</div>
                        <p className="text-slate-600">{settings.workingHours}</p>
                      </div>
                    </div>
                  )}
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>تواصل مباشرة عبر واتساب</span>
                </a>
              </div>

              {settings.mapEmbedUrl ? (
                <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm h-64">
                  <iframe
                    src={settings.mapEmbedUrl}
                    title="موقع شركة مدارات"
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              ) : (
                <div className="bg-white rounded-3xl border border-slate-200 p-6 text-center text-sm text-slate-500">
                  يمكن إضافة رابط خريطة الموقع والعنوان الدقيق من لوحة تحكم الإدارة.
                </div>
              )}
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3 bg-white rounded-3xl border border-slate-200 p-7 sm:p-10 shadow-sm">
              <h2 className="text-2xl font-extrabold text-[#0B3B8C] mb-2">
                أرسل لنا رسالة
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                اكتب استفسارك وسنقوم بمراجعته والتواصل معك.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
