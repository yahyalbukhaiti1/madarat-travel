import { z } from "zod";

export const bookingRequestSchema = z.object({
  fullName: z.string().trim().min(3, "يرجى إدخال الاسم الكامل (3 أحرف على الأقل)").max(120),
  phone: z
    .string()
    .trim()
    .min(7, "يرجى إدخال رقم هاتف صحيح")
    .max(25)
    .regex(/^[0-9+\-\s()]+$/, "صيغة رقم الهاتف غير صحيحة"),
  serviceType: z.string().trim().min(2, "يرجى اختيار نوع الخدمة").max(120),
  serviceId: z.string().trim().optional().nullable(),
  packageId: z.string().trim().optional().nullable(),
  destination: z.string().trim().min(2, "يرجى إدخال وجهة السفر").max(160),
  travelDate: z.string().trim().min(4, "يرجى تحديد تاريخ السفر المتوقع").max(40),
  travelersCount: z.coerce.number().int().min(1, "عدد المسافرين يجب أن يكون 1 على الأقل").max(500),
  details: z.string().trim().max(2000).optional().default(""),
});

export const contactMessageSchema = z.object({
  fullName: z.string().trim().min(3, "يرجى إدخال الاسم الكامل").max(120),
  phone: z
    .string()
    .trim()
    .min(7, "يرجى إدخال رقم هاتف صحيح")
    .max(25)
    .regex(/^[0-9+\-\s()]+$/, "صيغة رقم الهاتف غير صحيحة"),
  subject: z.string().trim().min(2).max(160).optional().default("استفسار عام"),
  message: z.string().trim().min(5, "يرجى كتابة رسالتك (5 أحرف على الأقل)").max(3000),
});

export const loginSchema = z.object({
  email: z.string().trim().email("يرجى إدخال بريد إلكتروني صحيح"),
  password: z.string().min(6, "كلمة المرور مطلوبة"),
});

export const serviceSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9-]+$/, "الرابط المختصر يجب أن يحتوي على حروف إنجليزية صغيرة وأرقام وشرطة فقط"),
  title: z.string().trim().min(2, "عنوان الخدمة مطلوب").max(120),
  shortDesc: z.string().trim().min(5, "الوصف المختصر مطلوب").max(400),
  description: z.string().trim().min(10, "الوصف التفصيلي مطلوب").max(5000),
  icon: z.string().trim().default("compass"),
  imageUrl: z.string().trim().min(1, "صورة الخدمة مطلوبة").max(500),
  features: z.array(z.string().trim().min(1)).default([]),
  isActive: z.boolean().default(true),
  sortOrder: z.coerce.number().int().default(0),
});

export const packageSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9-]+$/, "الرابط المختصر يجب أن يحتوي على حروف إنجليزية صغيرة وأرقام وشرطة فقط"),
  title: z.string().trim().min(2, "عنوان الباقة مطلوب").max(160),
  category: z.string().trim().min(2).max(80).default("عروض السفر"),
  summary: z.string().trim().min(5, "ملخص الباقة مطلوب").max(400),
  description: z.string().trim().min(10, "تفاصيل الباقة مطلوبة").max(5000),
  destination: z.string().trim().min(2, "الوجهة مطلوبة").max(160),
  duration: z.string().trim().max(80).optional().default(""),
  price: z.union([z.coerce.number().nonnegative(), z.null(), z.literal("")]).optional(),
  currency: z.string().trim().max(20).optional().default("ر.ي"),
  imageUrl: z.string().trim().min(1, "صورة الباقة مطلوبة").max(500),
  inclusions: z.array(z.string().trim().min(1)).default([]),
  isFeatured: z.boolean().default(false),
  isActive: z.boolean().default(true),
  sortOrder: z.coerce.number().int().default(0),
});

export const settingsSchema = z.object({
  companyName: z.string().trim().min(2).max(80),
  companyTag: z.string().trim().min(2).max(160),
  description: z.string().trim().min(10).max(1000),
  phone1: z.string().trim().min(5).max(30),
  phone2: z.string().trim().max(30).optional().default(""),
  whatsapp: z.string().trim().max(30).optional().default(""),
  email: z.string().trim().max(120).optional().default(""),
  address: z.string().trim().max(300).optional().default(""),
  mapEmbedUrl: z.string().trim().max(1000).optional().default(""),
  workingHours: z.string().trim().max(200).optional().default(""),
  facebookUrl: z.string().trim().max(300).optional().default(""),
  instagramUrl: z.string().trim().max(300).optional().default(""),
  twitterUrl: z.string().trim().max(300).optional().default(""),
  tiktokUrl: z.string().trim().max(300).optional().default(""),
  footerNote: z.string().trim().max(300).optional().default(""),
});

export const BOOKING_STATUS_OPTIONS = [
  { value: "NEW", label: "جديد", color: "bg-blue-100 text-blue-800 border-blue-200" },
  { value: "REVIEWING", label: "قيد المراجعة", color: "bg-amber-100 text-amber-800 border-amber-200" },
  { value: "CONTACTED", label: "تم التواصل", color: "bg-indigo-100 text-indigo-800 border-indigo-200" },
  { value: "COMPLETED", label: "مكتمل", color: "bg-emerald-100 text-emerald-800 border-emerald-200" },
  { value: "CANCELLED", label: "ملغي", color: "bg-rose-100 text-rose-800 border-rose-200" },
] as const;

export function getStatusMeta(status: string) {
  return (
    BOOKING_STATUS_OPTIONS.find((s) => s.value === status) || {
      value: status,
      label: status,
      color: "bg-slate-100 text-slate-700 border-slate-200",
    }
  );
}
