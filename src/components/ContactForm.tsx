"use client";

import { useState } from "react";
import { Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

export function ContactForm() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    subject: "استفسار عام",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "يرجى التحقق من البيانات المدخلة");
        return;
      }
      setSent(true);
      setForm({ fullName: "", phone: "", subject: "استفسار عام", message: "" });
    } catch {
      setError("حدث خطأ في الاتصال بالخادم، يرجى المحاولة لاحقاً.");
    } finally {
      setLoading(false);
    }
  }

  if (sent) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-8 text-center space-y-3">
        <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
        <h3 className="text-xl font-bold text-slate-900">تم إرسال رسالتك بنجاح</h3>
        <p className="text-sm text-slate-600">شكراً لتواصلك مع مدارات، سنرد عليك في أقرب وقت.</p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-2 px-5 py-2 rounded-xl bg-emerald-600 text-white text-sm font-bold"
        >
          إرسال رسالة أخرى
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="flex items-start gap-2 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-bold text-slate-800 mb-1.5">الاسم الكامل</label>
          <input
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="أدخل اسمك"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#0B3B8C] focus:ring-2 focus:ring-[#0B3B8C]/15 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-800 mb-1.5">رقم الهاتف</label>
          <input
            type="tel"
            required
            dir="ltr"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="7xxxxxxxx"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#0B3B8C] focus:ring-2 focus:ring-[#0B3B8C]/15 outline-none text-right"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-bold text-slate-800 mb-1.5">الموضوع</label>
        <input
          type="text"
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#0B3B8C] focus:ring-2 focus:ring-[#0B3B8C]/15 outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-bold text-slate-800 mb-1.5">الرسالة</label>
        <textarea
          rows={5}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="اكتب استفسارك هنا..."
          className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#0B3B8C] focus:ring-2 focus:ring-[#0B3B8C]/15 outline-none resize-y"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#0B3B8C] hover:bg-[#072760] disabled:opacity-60 text-white font-bold transition-colors"
      >
        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
        <span>{loading ? "جاري الإرسال..." : "إرسال الرسالة"}</span>
      </button>
    </form>
  );
}
