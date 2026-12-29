"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  ClipboardList,
  Briefcase,
  Package as PackageIcon,
  Image as ImageIcon,
  Settings,
  LogOut,
  Plus,
  Trash2,
  Edit3,
  MessageCircle,
  Search,
  CheckCircle2,
  ExternalLink,
  Upload,
  Loader2,
  Menu,
  X,
} from "lucide-react";
import { MadaratLogo } from "@/components/MadaratLogo";
import { BOOKING_STATUS_OPTIONS, getStatusMeta } from "@/lib/validation";
import { buildWhatsAppUrl, formatArabicDate, parseJsonArray } from "@/lib/format";

type TabId = "overview" | "bookings" | "services" | "packages" | "gallery" | "settings";

interface BookingItem {
  id: string;
  referenceCode: string;
  fullName: string;
  phone: string;
  serviceType: string;
  destination: string;
  travelDate: string;
  travelersCount: number;
  details: string;
  status: string;
  adminNotes: string;
  createdAt: string;
}

interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  description: string;
  icon: string;
  imageUrl: string;
  features: string;
  isActive: boolean;
  sortOrder: number;
}

interface PackageItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  destination: string;
  duration: string;
  price: number | null;
  currency: string;
  imageUrl: string;
  inclusions: string;
  isFeatured: boolean;
  isActive: boolean;
  sortOrder: number;
}

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  sortOrder: number;
}

interface SettingsItem {
  companyName: string;
  companyTag: string;
  description: string;
  phone1: string;
  phone2: string;
  whatsapp: string;
  email: string;
  address: string;
  mapEmbedUrl: string;
  workingHours: string;
  facebookUrl: string;
  instagramUrl: string;
  twitterUrl: string;
  tiktokUrl: string;
  footerNote: string;
}

interface AdminShellProps {
  user: { id: string; email: string; name: string; role: string };
  initialBookings: BookingItem[];
  initialServices: ServiceItem[];
  initialPackages: PackageItem[];
  initialGallery: GalleryItem[];
  initialSettings: SettingsItem;
}

export function AdminShell({
  user,
  initialBookings,
  initialServices,
  initialPackages,
  initialGallery,
  initialSettings,
}: AdminShellProps) {
  const router = useRouter();
  const [tab, setTab] = useState<TabId>("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [bookings, setBookings] = useState<BookingItem[]>(initialBookings);
  const [services, setServices] = useState<ServiceItem[]>(initialServices);
  const [packages, setPackages] = useState<PackageItem[]>(initialPackages);
  const [gallery, setGallery] = useState<GalleryItem[]>(initialGallery);
  const [settings, setSettings] = useState<SettingsItem>(initialSettings);

  // Filters
  const [bookingSearch, setBookingSearch] = useState("");
  const [bookingStatusFilter, setBookingStatusFilter] = useState("ALL");

  // Upload state
  const [uploading, setUploading] = useState(false);

  // Service Form
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [serviceForm, setServiceForm] = useState({
    slug: "",
    title: "",
    shortDesc: "",
    description: "",
    icon: "compass",
    imageUrl: "",
    featuresText: "",
    isActive: true,
    sortOrder: 0,
  });

  // Package Form
  const [editingPackageId, setEditingPackageId] = useState<string | null>(null);
  const [packageForm, setPackageForm] = useState({
    slug: "",
    title: "",
    category: "عروض السفر",
    summary: "",
    description: "",
    destination: "",
    duration: "",
    price: "",
    currency: "ر.ي",
    imageUrl: "",
    inclusionsText: "",
    isFeatured: false,
    isActive: true,
    sortOrder: 0,
  });

  // Gallery Form
  const [galleryForm, setGalleryForm] = useState({
    title: "",
    category: "عام",
    imageUrl: "",
    sortOrder: 0,
  });

  // Saving state
  const [savingSettings, setSavingSettings] = useState(false);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  async function uploadImageFile(file: File): Promise<string | null> {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "فشل رفع الصورة");
        return null;
      }
      showToast("تم رفع الصورة بنجاح");
      return data.url as string;
    } catch {
      alert("حدث خطأ أثناء رفع الصورة");
      return null;
    } finally {
      setUploading(false);
    }
  }

  // Stats
  const stats = useMemo(() => {
    const newCount = bookings.filter((b) => b.status === "NEW").length;
    const reviewingCount = bookings.filter((b) => b.status === "REVIEWING").length;
    const completedCount = bookings.filter((b) => b.status === "COMPLETED").length;
    return {
      totalBookings: bookings.length,
      newCount,
      reviewingCount,
      completedCount,
      servicesCount: services.length,
      packagesCount: packages.length,
      galleryCount: gallery.length,
    };
  }, [bookings, services, packages, gallery]);

  const filteredBookings = useMemo(() => {
    return bookings.filter((b) => {
      const matchesStatus =
        bookingStatusFilter === "ALL" || b.status === bookingStatusFilter;
      const q = bookingSearch.trim().toLowerCase();
      const matchesQuery =
        !q ||
        b.fullName.toLowerCase().includes(q) ||
        b.phone.toLowerCase().includes(q) ||
        b.destination.toLowerCase().includes(q) ||
        b.serviceType.toLowerCase().includes(q) ||
        b.referenceCode.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [bookings, bookingStatusFilter, bookingSearch]);

  // Booking Actions
  async function updateBooking(id: string, patch: { status?: string; adminNotes?: string }) {
    const res = await fetch(`/api/admin/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      const data = await res.json();
      setBookings((prev) =>
        prev.map((b) =>
          b.id === id ? { ...b, status: data.booking.status, adminNotes: data.booking.adminNotes } : b
        )
      );
      showToast("تم تحديث حالة الطلب");
    }
  }

  async function deleteBooking(id: string) {
    if (!confirm("هل أنت متأكد من حذف هذا الطلب نهائياً؟")) return;
    const res = await fetch(`/api/admin/bookings/${id}`, { method: "DELETE" });
    if (res.ok) {
      setBookings((prev) => prev.filter((b) => b.id !== id));
      showToast("تم حذف الطلب");
    }
  }

  // Service Actions
  function startEditService(s: ServiceItem) {
    setEditingServiceId(s.id);
    setServiceForm({
      slug: s.slug,
      title: s.title,
      shortDesc: s.shortDesc,
      description: s.description,
      icon: s.icon,
      imageUrl: s.imageUrl,
      featuresText: parseJsonArray(s.features).join("\n"),
      isActive: s.isActive,
      sortOrder: s.sortOrder,
    });
  }

  function resetServiceForm() {
    setEditingServiceId(null);
    setServiceForm({
      slug: "",
      title: "",
      shortDesc: "",
      description: "",
      icon: "compass",
      imageUrl: "",
      featuresText: "",
      isActive: true,
      sortOrder: 0,
    });
  }

  async function submitService(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      slug: serviceForm.slug,
      title: serviceForm.title,
      shortDesc: serviceForm.shortDesc,
      description: serviceForm.description,
      icon: serviceForm.icon,
      imageUrl: serviceForm.imageUrl,
      features: serviceForm.featuresText
        .split("\n")
        .map((x) => x.trim())
        .filter(Boolean),
      isActive: serviceForm.isActive,
      sortOrder: Number(serviceForm.sortOrder) || 0,
    };

    const url = editingServiceId
      ? `/api/admin/services/${editingServiceId}`
      : "/api/admin/services";
    const method = editingServiceId ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      alert(data.error || "تعذر حفظ الخدمة");
      return;
    }

    if (editingServiceId) {
      setServices((prev) => prev.map((s) => (s.id === editingServiceId ? data.service : s)));
      showToast("تم تعديل الخدمة بنجاح");
    } else {
      setServices((prev) => [...prev, data.service]);
      showToast("تمت إضافة الخدمة بنجاح");
    }
    resetServiceForm();
  }

  async function deleteService(id: string) {
    if (!confirm("هل أنت متأكد من حذف هذه الخدمة؟")) return;
    const res = await fetch(`/api/admin/services/${id}`, { method: "DELETE" });
    if (res.ok) {
      setServices((prev) => prev.filter((s) => s.id !== id));
      showToast("تم حذف الخدمة");
    }
  }

  // Package Actions
  function startEditPackage(p: PackageItem) {
    setEditingPackageId(p.id);
    setPackageForm({
      slug: p.slug,
      title: p.title,
      category: p.category,
      summary: p.summary,
      description: p.description,
      destination: p.destination,
      duration: p.duration,
      price: p.price !== null ? String(p.price) : "",
      currency: p.currency,
      imageUrl: p.imageUrl,
      inclusionsText: parseJsonArray(p.inclusions).join("\n"),
      isFeatured: p.isFeatured,
      isActive: p.isActive,
      sortOrder: p.sortOrder,
    });
  }

  function resetPackageForm() {
    setEditingPackageId(null);
    setPackageForm({
      slug: "",
      title: "",
      category: "عروض السفر",
      summary: "",
      description: "",
      destination: "",
      duration: "",
      price: "",
      currency: "ر.ي",
      imageUrl: "",
      inclusionsText: "",
      isFeatured: false,
      isActive: true,
      sortOrder: 0,
    });
  }

  async function submitPackage(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      slug: packageForm.slug,
      title: packageForm.title,
      category: packageForm.category,
      summary: packageForm.summary,
      description: packageForm.description,
      destination: packageForm.destination,
      duration: packageForm.duration,
      price: packageForm.price.trim() === "" ? null : Number(packageForm.price),
      currency: packageForm.currency,
      imageUrl: packageForm.imageUrl,
      inclusions: packageForm.inclusionsText
        .split("\n")
        .map((x) => x.trim())
        .filter(Boolean),
      isFeatured: packageForm.isFeatured,
      isActive: packageForm.isActive,
      sortOrder: Number(packageForm.sortOrder) || 0,
    };

    const url = editingPackageId
      ? `/api/admin/packages/${editingPackageId}`
      : "/api/admin/packages";
    const method = editingPackageId ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      alert(data.error || "تعذر حفظ الباقة");
      return;
    }

    if (editingPackageId) {
      setPackages((prev) => prev.map((p) => (p.id === editingPackageId ? data.package : p)));
      showToast("تم تعديل الباقة بنجاح");
    } else {
      setPackages((prev) => [data.package, ...prev]);
      showToast("تمت إضافة الباقة بنجاح");
    }
    resetPackageForm();
  }

  async function deletePackage(id: string) {
    if (!confirm("هل أنت متأكد من حذف هذه الباقة؟")) return;
    const res = await fetch(`/api/admin/packages/${id}`, { method: "DELETE" });
    if (res.ok) {
      setPackages((prev) => prev.filter((p) => p.id !== id));
      showToast("تم حذف الباقة");
    }
  }

  // Gallery Actions
  async function submitGallery(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/gallery", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(galleryForm),
    });
    const data = await res.json();
    if (!res.ok) {
      alert(data.error || "تعذر إضافة الصورة");
      return;
    }
    setGallery((prev) => [data.image, ...prev]);
    setGalleryForm({ title: "", category: "عام", imageUrl: "", sortOrder: 0 });
    showToast("تمت إضافة الصورة للمعرض");
  }

  async function deleteGalleryImage(id: string) {
    if (!confirm("هل أنت متأكد من حذف هذه الصورة؟")) return;
    const res = await fetch(`/api/admin/gallery/${id}`, { method: "DELETE" });
    if (res.ok) {
      setGallery((prev) => prev.filter((g) => g.id !== id));
      showToast("تم حذف الصورة");
    }
  }

  // Settings Save
  async function submitSettings(e: React.FormEvent) {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "تعذر حفظ الإعدادات");
        return;
      }
      setSettings(data.settings);
      showToast("تم حفظ إعدادات الموقع بنجاح");
    } finally {
      setSavingSettings(false);
    }
  }

  const navItems: { id: TabId; label: string; icon: typeof LayoutDashboard; badge?: number }[] = [
    { id: "overview", label: "نظرة عامة", icon: LayoutDashboard },
    { id: "bookings", label: "طلبات الحجز", icon: ClipboardList, badge: stats.newCount },
    { id: "services", label: "إدارة الخدمات", icon: Briefcase },
    { id: "packages", label: "العروض والباقات", icon: PackageIcon },
    { id: "gallery", label: "معرض الصور", icon: ImageIcon },
    { id: "settings", label: "إعدادات الموقع", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col lg:flex-row">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-600 text-white text-sm font-bold shadow-xl">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toast}</span>
        </div>
      )}

      {/* Mobile Top Bar */}
      <div className="lg:hidden bg-[#072760] text-white px-4 py-3 flex items-center justify-between sticky top-0 z-40">
        <MadaratLogo variant="light" showTag={false} />
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="p-2 rounded-lg bg-white/10"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`${
          mobileMenuOpen ? "block" : "hidden"
        } lg:flex lg:flex-col w-full lg:w-72 bg-[#072760] text-white shrink-0 lg:min-h-screen`}
      >
        <div className="p-6 border-b border-white/10 hidden lg:block">
          <MadaratLogo variant="light" />
        </div>

        <nav className="p-4 space-y-1.5 flex-1">
          {navItems.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                  active
                    ? "bg-[#F97316] text-white shadow-sm"
                    : "text-blue-100 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-3">
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-xs bg-white text-[#0B3B8C] font-extrabold">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <div className="px-3 py-2 text-xs text-blue-200">
            <div className="font-bold text-white">{user.name}</div>
            <div dir="ltr" className="text-right truncate">{user.email}</div>
          </div>
          <Link
            href="/"
            target="_blank"
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-semibold transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            <span>عرض الموقع</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/35 text-rose-100 text-sm font-semibold transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 max-w-[1400px] w-full mx-auto">
        {/* ==================== OVERVIEW ==================== */}
        {tab === "overview" && (
          <div className="space-y-8">
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
                لوحة تحكم مدارات
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                ملخص سريع للطلبات والخدمات والعروض المسجلة في النظام.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                { label: "إجمالي طلبات الحجز", value: stats.totalBookings, accent: "border-r-[#0B3B8C]" },
                { label: "الطلبات الجديدة", value: stats.newCount, accent: "border-r-[#F97316]" },
                { label: "طلبات قيد المراجعة", value: stats.reviewingCount, accent: "border-r-amber-500" },
                { label: "عدد الخدمات", value: stats.servicesCount, accent: "border-r-blue-500" },
                { label: "عدد الباقات والعروض", value: stats.packagesCount, accent: "border-r-emerald-500" },
                { label: "صور المعرض", value: stats.galleryCount, accent: "border-r-indigo-500" },
              ].map((card) => (
                <div
                  key={card.label}
                  className={`bg-white rounded-2xl p-6 border border-slate-200 border-r-4 ${card.accent} shadow-sm`}
                >
                  <div className="text-sm font-semibold text-slate-500">{card.label}</div>
                  <div className="text-3xl font-black text-slate-900 mt-2">{card.value}</div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-slate-900">أحدث طلبات الحجز</h2>
                <button
                  type="button"
                  onClick={() => setTab("bookings")}
                  className="text-sm font-bold text-[#0B3B8C] hover:text-[#F97316]"
                >
                  عرض الكل
                </button>
              </div>
              {bookings.length === 0 ? (
                <p className="text-sm text-slate-500 py-6 text-center">
                  لا توجد طلبات حجز حتى الآن.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-right">
                    <thead>
                      <tr className="border-b border-slate-100 text-slate-500">
                        <th className="py-3 px-2 font-semibold">المرجع</th>
                        <th className="py-3 px-2 font-semibold">العميل</th>
                        <th className="py-3 px-2 font-semibold">الخدمة</th>
                        <th className="py-3 px-2 font-semibold">الوجهة</th>
                        <th className="py-3 px-2 font-semibold">الحالة</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.slice(0, 5).map((b) => {
                        const meta = getStatusMeta(b.status);
                        return (
                          <tr key={b.id} className="border-b border-slate-50">
                            <td className="py-3 px-2 font-mono text-xs" dir="ltr">
                              {b.referenceCode}
                            </td>
                            <td className="py-3 px-2 font-bold">{b.fullName}</td>
                            <td className="py-3 px-2">{b.serviceType}</td>
                            <td className="py-3 px-2">{b.destination}</td>
                            <td className="py-3 px-2">
                              <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold border ${meta.color}`}>
                                {meta.label}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== BOOKINGS ==================== */}
        {tab === "bookings" && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-black text-slate-900">إدارة طلبات الحجز</h1>
              <p className="text-sm text-slate-500">
                راجع الطلبات، حدّث حالتها، أضف ملاحظاتك الإدارية، وتواصل مع العميل عبر واتساب.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={bookingSearch}
                  onChange={(e) => setBookingSearch(e.target.value)}
                  placeholder="ابحث بالاسم، الهاتف، الوجهة، أو رقم المرجع..."
                  className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-[#0B3B8C]"
                />
              </div>
              <select
                value={bookingStatusFilter}
                onChange={(e) => setBookingStatusFilter(e.target.value)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white font-semibold"
              >
                <option value="ALL">جميع الحالات</option>
                {BOOKING_STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-4">
              {filteredBookings.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500 text-sm">
                  لا توجد طلبات مطابقة للبحث الحالي.
                </div>
              ) : (
                filteredBookings.map((b) => {
                  const meta = getStatusMeta(b.status);
                  const waUrl = buildWhatsAppUrl(
                    b.phone,
                    `مرحباً ${b.fullName}، بخصوص طلب الحجز رقم ${b.referenceCode} من شركة مدارات.`
                  );
                  return (
                    <div
                      key={b.id}
                      className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <span className="font-extrabold text-lg text-slate-900">
                              {b.fullName}
                            </span>
                            <span className="font-mono text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-600" dir="ltr">
                              {b.referenceCode}
                            </span>
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${meta.color}`}>
                              {meta.label}
                            </span>
                          </div>
                          <div className="text-xs text-slate-500 mt-1">
                            تاريخ الإرسال: {formatArabicDate(b.createdAt)}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                          >
                            <MessageCircle className="w-4 h-4" />
                            <span>واتساب</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => deleteBooking(b.id)}
                            className="p-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50"
                            title="حذف الطلب"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm bg-slate-50 p-4 rounded-xl">
                        <div>
                          <span className="text-xs text-slate-500 block">الهاتف</span>
                          <a href={`tel:${b.phone}`} className="font-bold text-[#0B3B8C]" dir="ltr">
                            {b.phone}
                          </a>
                        </div>
                        <div>
                          <span className="text-xs text-slate-500 block">الخدمة</span>
                          <span className="font-bold">{b.serviceType}</span>
                        </div>
                        <div>
                          <span className="text-xs text-slate-500 block">الوجهة</span>
                          <span className="font-bold">{b.destination}</span>
                        </div>
                        <div>
                          <span className="text-xs text-slate-500 block">التاريخ / المسافرون</span>
                          <span className="font-bold">
                            {b.travelDate} ({b.travelersCount})
                          </span>
                        </div>
                      </div>

                      {b.details && (
                        <p className="text-sm text-slate-700 bg-blue-50/60 p-3 rounded-xl border border-blue-100">
                          <strong>تفاصيل العميل:</strong> {b.details}
                        </p>
                      )}

                      <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-slate-100">
                        <select
                          value={b.status}
                          onChange={(e) => updateBooking(b.id, { status: e.target.value })}
                          className="px-3 py-2 rounded-xl border border-slate-300 text-sm font-semibold bg-white"
                        >
                          {BOOKING_STATUS_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                        <input
                          type="text"
                          defaultValue={b.adminNotes}
                          onBlur={(e) => {
                            if (e.target.value !== b.adminNotes) {
                              updateBooking(b.id, { adminNotes: e.target.value });
                            }
                          }}
                          placeholder="أضف ملاحظة إدارية (تُحفظ تلقائياً عند الخروج من الحقل)..."
                          className="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-[#0B3B8C]"
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* ==================== SERVICES ==================== */}
        {tab === "services" && (
          <div className="space-y-6">
            <h1 className="text-2xl font-black text-slate-900">إدارة الخدمات</h1>

            <form
              onSubmit={submitService}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4"
            >
              <h2 className="font-bold text-[#0B3B8C]">
                {editingServiceId ? "تعديل الخدمة" : "إضافة خدمة جديدة"}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <input
                  type="text"
                  required
                  placeholder="عنوان الخدمة (مثال: الحج والعمرة)"
                  value={serviceForm.title}
                  onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
                <input
                  type="text"
                  required
                  dir="ltr"
                  placeholder="slug-in-english"
                  value={serviceForm.slug}
                  onChange={(e) => setServiceForm({ ...serviceForm, slug: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-left"
                />
                <select
                  value={serviceForm.icon}
                  onChange={(e) => setServiceForm({ ...serviceForm, icon: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
                >
                  <option value="landmark">حرم / معلم</option>
                  <option value="plane">طائرة</option>
                  <option value="globe">كرة أرضية</option>
                  <option value="bus">حافلة</option>
                  <option value="palmtree">سياحة</option>
                  <option value="headphones">استشارات</option>
                  <option value="compass">بوصلة</option>
                </select>
              </div>
              <input
                type="text"
                required
                placeholder="وصف مختصر يظهر في البطاقة"
                value={serviceForm.shortDesc}
                onChange={(e) => setServiceForm({ ...serviceForm, shortDesc: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
              <textarea
                rows={3}
                required
                placeholder="الوصف التفصيلي للخدمة"
                value={serviceForm.description}
                onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
              <textarea
                rows={3}
                placeholder="المميزات (كل ميزة في سطر مستقل)"
                value={serviceForm.featuresText}
                onChange={(e) => setServiceForm({ ...serviceForm, featuresText: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
              <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                <input
                  type="text"
                  required
                  dir="ltr"
                  placeholder="رابط الصورة أو ارفع ملفاً"
                  value={serviceForm.imageUrl}
                  onChange={(e) => setServiceForm({ ...serviceForm, imageUrl: e.target.value })}
                  className="flex-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-left"
                />
                <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-sm font-bold cursor-pointer shrink-0">
                  {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                  <span>رفع صورة</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const url = await uploadImageFile(f);
                      if (url) setServiceForm((prev) => ({ ...prev, imageUrl: url }));
                    }}
                  />
                </label>
              </div>
              <div className="flex items-center gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B3B8C] hover:bg-[#072760] text-white text-sm font-bold"
                >
                  <Plus className="w-4 h-4" />
                  <span>{editingServiceId ? "حفظ التعديلات" : "إضافة الخدمة"}</span>
                </button>
                {editingServiceId && (
                  <button
                    type="button"
                    onClick={resetServiceForm}
                    className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
                  >
                    إلغاء
                  </button>
                )}
              </div>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {services.map((s) => (
                <div key={s.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                  <img src={s.imageUrl} alt={s.title} className="w-full h-40 object-cover" />
                  <div className="p-4 space-y-2">
                    <div className="font-bold text-slate-900">{s.title}</div>
                    <div className="text-xs text-slate-500 line-clamp-2">{s.shortDesc}</div>
                    <div className="flex gap-2 pt-3">
                      <button
                        type="button"
                        onClick={() => startEditService(s)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-blue-50 text-[#0B3B8C] text-xs font-bold hover:bg-blue-100"
                      >
                        <Edit3 className="w-3.5 h-3.5" /> تعديل
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteService(s.id)}
                        className="px-3 py-2 rounded-xl bg-rose-50 text-rose-600 text-xs font-bold hover:bg-rose-100"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== PACKAGES ==================== */}
        {tab === "packages" && (
          <div className="space-y-6">
            <h1 className="text-2xl font-black text-slate-900">إدارة العروض والباقات</h1>

            <form
              onSubmit={submitPackage}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4"
            >
              <h2 className="font-bold text-[#0B3B8C]">
                {editingPackageId ? "تعديل الباقة" : "إضافة باقة جديدة"}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <input
                  type="text"
                  required
                  placeholder="عنوان الباقة"
                  value={packageForm.title}
                  onChange={(e) => setPackageForm({ ...packageForm, title: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
                <input
                  type="text"
                  required
                  dir="ltr"
                  placeholder="package-slug"
                  value={packageForm.slug}
                  onChange={(e) => setPackageForm({ ...packageForm, slug: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-left"
                />
                <input
                  type="text"
                  placeholder="التصنيف (مثال: الحج والعمرة)"
                  value={packageForm.category}
                  onChange={(e) => setPackageForm({ ...packageForm, category: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="الوجهة"
                  value={packageForm.destination}
                  onChange={(e) => setPackageForm({ ...packageForm, destination: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
                <input
                  type="text"
                  placeholder="المدة (اختياري)"
                  value={packageForm.duration}
                  onChange={(e) => setPackageForm({ ...packageForm, duration: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="السعر (اختياري)"
                    value={packageForm.price}
                    onChange={(e) => setPackageForm({ ...packageForm, price: e.target.value })}
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="العملة"
                    value={packageForm.currency}
                    onChange={(e) => setPackageForm({ ...packageForm, currency: e.target.value })}
                    className="w-20 px-2 py-2.5 rounded-xl border border-slate-300 text-sm text-center"
                  />
                </div>
              </div>
              <input
                type="text"
                required
                placeholder="ملخص الباقة"
                value={packageForm.summary}
                onChange={(e) => setPackageForm({ ...packageForm, summary: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
              <textarea
                rows={3}
                required
                placeholder="تفاصيل الباقة"
                value={packageForm.description}
                onChange={(e) => setPackageForm({ ...packageForm, description: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
              <textarea
                rows={2}
                placeholder="ما تشمله الباقة (كل بند في سطر)"
                value={packageForm.inclusionsText}
                onChange={(e) => setPackageForm({ ...packageForm, inclusionsText: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
              <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                <input
                  type="text"
                  required
                  dir="ltr"
                  placeholder="رابط الصورة أو ارفع ملفاً"
                  value={packageForm.imageUrl}
                  onChange={(e) => setPackageForm({ ...packageForm, imageUrl: e.target.value })}
                  className="flex-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-left"
                />
                <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-sm font-bold cursor-pointer shrink-0">
                  {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                  <span>رفع صورة</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const url = await uploadImageFile(f);
                      if (url) setPackageForm((prev) => ({ ...prev, imageUrl: url }));
                    }}
                  />
                </label>
              </div>
              <div className="flex flex-wrap items-center gap-5">
                <label className="inline-flex items-center gap-2 text-sm font-semibold">
                  <input
                    type="checkbox"
                    checked={packageForm.isActive}
                    onChange={(e) => setPackageForm({ ...packageForm, isActive: e.target.checked })}
                  />
                  مفعّل
                </label>
                <label className="inline-flex items-center gap-2 text-sm font-semibold">
                  <input
                    type="checkbox"
                    checked={packageForm.isFeatured}
                    onChange={(e) => setPackageForm({ ...packageForm, isFeatured: e.target.checked })}
                  />
                  عرض مميز في الرئيسية
                </label>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B3B8C] hover:bg-[#072760] text-white text-sm font-bold"
                >
                  <Plus className="w-4 h-4" />
                  <span>{editingPackageId ? "حفظ التعديلات" : "إضافة الباقة"}</span>
                </button>
                {editingPackageId && (
                  <button
                    type="button"
                    onClick={resetPackageForm}
                    className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
                  >
                    إلغاء
                  </button>
                )}
              </div>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {packages.map((p) => (
                <div key={p.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                  <img src={p.imageUrl} alt={p.title} className="w-full h-40 object-cover" />
                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-slate-900">{p.title}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${p.isActive ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"}`}>
                        {p.isActive ? "نشط" : "متوقف"}
                      </span>
                    </div>
                    <div className="text-xs font-bold text-[#0B3B8C]">
                      {p.price !== null ? `${p.price} ${p.currency}` : "السعر عند الاستفسار"}
                    </div>
                    <div className="flex gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => startEditPackage(p)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-blue-50 text-[#0B3B8C] text-xs font-bold hover:bg-blue-100"
                      >
                        <Edit3 className="w-3.5 h-3.5" /> تعديل
                      </button>
                      <button
                        type="button"
                        onClick={() => deletePackage(p.id)}
                        className="px-3 py-2 rounded-xl bg-rose-50 text-rose-600 text-xs font-bold hover:bg-rose-100"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== GALLERY ==================== */}
        {tab === "gallery" && (
          <div className="space-y-6">
            <h1 className="text-2xl font-black text-slate-900">إدارة معرض الصور</h1>

            <form
              onSubmit={submitGallery}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="عنوان الصورة"
                  value={galleryForm.title}
                  onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
                <input
                  type="text"
                  placeholder="التصنيف"
                  value={galleryForm.category}
                  onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                <input
                  type="text"
                  required
                  dir="ltr"
                  placeholder="رابط الصورة أو ارفع ملفاً"
                  value={galleryForm.imageUrl}
                  onChange={(e) => setGalleryForm({ ...galleryForm, imageUrl: e.target.value })}
                  className="flex-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-left"
                />
                <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-sm font-bold cursor-pointer shrink-0">
                  {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                  <span>رفع صورة</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const url = await uploadImageFile(f);
                      if (url) setGalleryForm((prev) => ({ ...prev, imageUrl: url }));
                    }}
                  />
                </label>
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B3B8C] hover:bg-[#072760] text-white text-sm font-bold"
              >
                <Plus className="w-4 h-4" />
                <span>إضافة إلى المعرض</span>
              </button>
            </form>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {gallery.map((g) => (
                <div key={g.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                  <img src={g.imageUrl} alt={g.title} className="w-full h-44 object-cover" />
                  <div className="p-4 flex items-center justify-between gap-2">
                    <div>
                      <div className="font-bold text-sm text-slate-900">{g.title}</div>
                      <div className="text-xs text-slate-500">{g.category}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteGalleryImage(g.id)}
                      className="p-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== SETTINGS ==================== */}
        {tab === "settings" && (
          <div className="space-y-6">
            <h1 className="text-2xl font-black text-slate-900">إعدادات الموقع</h1>

            <form
              onSubmit={submitSettings}
              className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">اسم الشركة</label>
                  <input
                    type="text"
                    required
                    value={settings.companyName}
                    onChange={(e) => setSettings({ ...settings, companyName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">الوصف المختصر بجانب الاسم</label>
                  <input
                    type="text"
                    required
                    value={settings.companyTag}
                    onChange={(e) => setSettings({ ...settings, companyTag: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">رقم الهاتف الأول</label>
                  <input
                    type="text"
                    dir="ltr"
                    required
                    value={settings.phone1}
                    onChange={(e) => setSettings({ ...settings, phone1: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-right"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">رقم الهاتف الثاني</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={settings.phone2}
                    onChange={(e) => setSettings({ ...settings, phone2: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-right"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">رقم واتساب (مع رمز الدولة)</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={settings.whatsapp}
                    onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-right"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">البريد الإلكتروني</label>
                  <input
                    type="email"
                    dir="ltr"
                    value={settings.email}
                    onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-left"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">العنوان</label>
                  <input
                    type="text"
                    value={settings.address}
                    onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">أوقات العمل</label>
                  <input
                    type="text"
                    value={settings.workingHours}
                    onChange={(e) => setSettings({ ...settings, workingHours: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">وصف الشركة</label>
                <textarea
                  rows={3}
                  required
                  value={settings.description}
                  onChange={(e) => setSettings({ ...settings, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">رابط تضمين الخريطة (Google Maps Embed URL)</label>
                <input
                  type="text"
                  dir="ltr"
                  value={settings.mapEmbedUrl}
                  onChange={(e) => setSettings({ ...settings, mapEmbedUrl: e.target.value })}
                  placeholder="https://www.google.com/maps/embed?..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-left"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  dir="ltr"
                  placeholder="رابط فيسبوك"
                  value={settings.facebookUrl}
                  onChange={(e) => setSettings({ ...settings, facebookUrl: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-left"
                />
                <input
                  type="text"
                  dir="ltr"
                  placeholder="رابط إنستغرام"
                  value={settings.instagramUrl}
                  onChange={(e) => setSettings({ ...settings, instagramUrl: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-left"
                />
                <input
                  type="text"
                  dir="ltr"
                  placeholder="رابط إكس (تويتر)"
                  value={settings.twitterUrl}
                  onChange={(e) => setSettings({ ...settings, twitterUrl: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-left"
                />
                <input
                  type="text"
                  dir="ltr"
                  placeholder="رابط تيك توك"
                  value={settings.tiktokUrl}
                  onChange={(e) => setSettings({ ...settings, tiktokUrl: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-left"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">نص حقوق الفوتر</label>
                <input
                  type="text"
                  value={settings.footerNote}
                  onChange={(e) => setSettings({ ...settings, footerNote: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={savingSettings}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#F97316] hover:bg-[#EA580C] disabled:opacity-60 text-white font-bold transition-colors"
              >
                {savingSettings && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>حفظ الإعدادات</span>
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
