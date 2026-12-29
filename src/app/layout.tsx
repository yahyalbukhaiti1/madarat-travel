import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { getSiteSettings } from "@/lib/settings";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-cairo",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "مدارات للسفريات وخدمات الحج والعمرة",
    template: "%s | مدارات للسفريات والحج والعمرة",
  },
  description:
    "شركة مدارات للسفريات وخدمات الحج والعمرة؛ تنظيم رحلات الحج والعمرة، إصدار تذاكر الطيران، السفريات الداخلية والخارجية، النقل والمواصلات، والرحلات السياحية.",
  keywords: [
    "مدارات",
    "مدارات للسفريات",
    "الحج والعمرة",
    "تذاكر طيران",
    "سفريات داخلية وخارجية",
    "نقل ومواصلات",
    "رحلات سياحية",
  ],
  openGraph: {
    type: "website",
    locale: "ar_YE",
    siteName: "مدارات للسفريات وخدمات الحج والعمرة",
    title: "مدارات للسفريات وخدمات الحج والعمرة",
    description:
      "خدمات متكاملة للحج والعمرة، تذاكر الطيران، السفريات الخارجية، النقل، والرحلات السياحية.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: `${settings.companyName} ${settings.companyTag}`,
    description: settings.description,
    telephone: settings.phone1,
    url: SITE_URL,
  };

  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="font-[family-name:var(--font-cairo)] min-h-screen flex flex-col bg-white text-slate-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar phone1={settings.phone1} />
        <main className="flex-1">{children}</main>
        <Footer settings={settings} />
        <WhatsAppFloat whatsapp={settings.whatsapp || settings.phone1} />
      </body>
    </html>
  );
}
