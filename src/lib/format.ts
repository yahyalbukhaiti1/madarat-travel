export function parseJsonArray(raw: string | null | undefined): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function buildWhatsAppUrl(phone: string, text?: string): string {
  const digits = phone.replace(/[^\d]/g, "");
  const normalized = digits.startsWith("00")
    ? digits.slice(2)
    : digits.length === 9 && digits.startsWith("7")
    ? `967${digits}`
    : digits;
  const query = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${normalized}${query}`;
}

export function generateReferenceCode(): string {
  const now = new Date();
  const y = String(now.getFullYear()).slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `MDR-${y}${m}${d}-${rand}`;
}

export function formatArabicDate(date: Date | string): string {
  try {
    return new Intl.DateTimeFormat("ar-YE", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(date));
  } catch {
    return String(date);
  }
}
