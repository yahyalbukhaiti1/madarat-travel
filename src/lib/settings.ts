import { prisma } from "./prisma";

export async function getSiteSettings() {
  try {
    const existing = await prisma.siteSettings.findUnique({
      where: { id: "default" },
    });

    if (existing) return existing;
  } catch (err) {
    console.warn("SiteSettings fallback used (DB not connected or not migrated yet):", err);
  }

  return {
    id: "default",
    companyName: "مدارات",
    companyTag: "للسفريات وخدمات الحج والعمرة",
    description:
      "شركة مدارات للسفريات وخدمات الحج والعمرة؛ نوفر حلول سفر متكاملة تشمل خدمات الحج والعمرة، إصدار تذاكر الطيران، السفريات الداخلية والخارجية، النقل والمواصلات، وتنظيم الرحلات السياحية.",
    phone1: "784121777",
    phone2: "784120777",
    whatsapp: "967784121777",
    email: "madarat.sf@gmail.com",
    address: "",
    mapEmbedUrl: "",
    workingHours: "",
    facebookUrl: "",
    instagramUrl: "",
    twitterUrl: "",
    tiktokUrl: "",
    footerNote: "جميع الحقوق محفوظة لشركة مدارات للسفريات وخدمات الحج والعمرة.",
    updatedAt: new Date(),
  };
}
