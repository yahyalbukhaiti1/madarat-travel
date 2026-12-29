"use client";

import { useState } from "react";
import { CalendarCheck, CheckCircle2, Loader2, MessageCircle, AlertCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/format";

interface BookingFormProps {
  services: { id: string; title: string }[];
  defaultService?: string;
  defaultServiceId?: string;
  defaultPackageId?: string;
  whatsapp?: string;
}

export function BookingForm({
  services,
  defaultService = "",
  defaultServiceId = "",
  defaultPackageId = "",
  whatsapp = "967784121777",
}: BookingFormProps) {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    serviceType: defaultService || (services[0]?.title ?? "الحج والعمرة"),
    serviceId: defaultServiceId,
    packageId: defaultPackageId,
    destination: "",
    travelDate: "",
    travelersCount: 1,
    details: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{
    referenceCode: string;
    fullName: string;
    serviceType: string;
    destination: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "يرجى التحقق من البيانات المدخلة");
        return;
      }

      setSuccess({
        referenceCode: data.booking.referenceCode,
        fullName: data.booking.fullName,
        serviceType: data.booking.serviceType,
        destination: data.booking.destination,
      });
    } catch {
      setError("حدث خطأ في الاتصال بالخادم، يرجى المحاولة مرة أخرى.");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    const waUrl = buildWhatsAppUrl(
      whatsapp,
      `مرحباً، أرسلت طلب حجز رقم ${success.referenceCode} باسم ${success.fullName} لخدمة (${success.serviceType}) إلى وجهة (${success.destination}).`
    );

    return (
      <div className="bg-white rounded-3xl border border-emerald-200 p-8 sm:p-10 shadow-sm text-center space-y-5">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900">
          تم استلام طلب الحجز بنجاح
        </h2>
        <p className="text-slate-600 max-w-md mx-auto leading-relaxed">
          شكراً لك <strong>{success.fullName}</strong>. تم حفظ طلبك في نظامنا وسيتواصل معك فريق مدارات في أقرب وقت لتأكيد التفاصيل.
        </p>
        <div className="inline-block px-5 py-3 rounded-2xl bg-slate-50 border border-slate-200">
          <span className="text-xs text-slate-500 block">رقم مرجع الطلب</span>
          <span className="text-xl font-black text-[#0B3B8C]" dir="ltr">
            {success.referenceCode}
          </span>
        </div>
        <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            <span>متابعة الطلب عبر واتساب</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSuccess(null);
              setForm((prev) => ({
                ...prev,
                fullName: "",
                phone: "",
                destination: "",
                travelDate: "",
                travelersCount: 1,
                details: "",
              }));
            }}
            className="px-6 py-3 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 font-bold transition-colors"
          >
            إرسال طلب جديد
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6"
    >
      {error && (
        <div className="flex items-start gap-2.5 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-bold text-slate-800 mb-2">
            الاسم الكامل <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="أدخل اسمك الكامل"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#0B3B8C] focus:ring-2 focus:ring-[#0B3B8C]/15 outline-none transition"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-800 mb-2">
            رقم الهاتف <span className="text-rose-500">*</span>
          </label>
          <input
            type="tel"
            required
            dir="ltr"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="7xxxxxxxx"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#0B3B8C] focus:ring-2 focus:ring-[#0B3B8C]/15 outline-none transition text-right"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-800 mb-2">
            نوع الخدمة المطلوبة <span className="text-rose-500">*</span>
          </label>
          <select
            required
            value={form.serviceType}
            onChange={(e) => {
              const selected = services.find((s) => s.title === e.target.value);
              setForm({
                ...form,
                serviceType: e.target.value,
                serviceId: selected?.id || "",
              });
            }}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#0B3B8C] focus:ring-2 focus:ring-[#0B3B8C]/15 outline-none transition bg-white"
          >
            {services.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
            {defaultService && !services.some((s) => s.title === defaultService) && (
              <option value={defaultService}>{defaultService}</option>
            )}
          </select>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-800 mb-2">
            وجهة السفر <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            required
            value={form.destination}
            onChange={(e) => setForm({ ...form, destination: e.target.value })}
            placeholder="مثال: مكة المكرمة / المدينة / وجهة دولية"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#0B3B8C] focus:ring-2 focus:ring-[#0B3B8C]/15 outline-none transition"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-800 mb-2">
            تاريخ السفر المتوقع <span className="text-rose-500">*</span>
          </label>
          <input
            type="date"
            required
            value={form.travelDate}
            onChange={(e) => setForm({ ...form, travelDate: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#0B3B8C] focus:ring-2 focus:ring-[#0B3B8C]/15 outline-none transition"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-800 mb-2">
            عدد المسافرين <span className="text-rose-500">*</span>
          </label>
          <input
            type="number"
            min={1}
            max={500}
            required
            value={form.travelersCount}
            onChange={(e) =>
              setForm({ ...form, travelersCount: Number(e.target.value) || 1 })
            }
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#0B3B8C] focus:ring-2 focus:ring-[#0B3B8C]/15 outline-none transition"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-bold text-slate-800 mb-2">
          تفاصيل إضافية (اختياري)
        </label>
        <textarea
          rows={4}
          value={form.details}
          onChange={(e) => setForm({ ...form, details: e.target.value })}
          placeholder="اكتب أي ملاحظات أو تفضيلات خاصة بالرحلة أو الإقامة..."
          className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#0B3B8C] focus:ring-2 focus:ring-[#0B3B8C]/15 outline-none transition resize-y"
        />
      </div>

      <div className="p-4 rounded-2xl bg-blue-50 border border-blue-100 text-xs text-[#0B3B8C] leading-relaxed">
        تنويه مهم: إرسال هذا النموذج يُسجّل <strong>طلب حجز واستفسار</strong> لدى شركة مدارات، ولا يُعد تأكيداً فعلياً لتذكرة أو رحلة إلا بعد تواصل الفريق وتأكيد الحجز رسمياً.
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#F97316] hover:bg-[#EA580C] disabled:opacity-60 text-white font-bold text-base shadow-lg shadow-orange-500/25 transition-all"
      >
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>جاري إرسال الطلب...</span>
          </>
        ) : (
          <>
            <CalendarCheck className="w-5 h-5" />
            <span>إرسال طلب الحجز</span>
          </>
        )}
      </button>
    </form>
  );
}
