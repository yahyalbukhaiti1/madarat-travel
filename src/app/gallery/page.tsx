import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "معرض الصور",
  description: "صور من خدمات ورحلات مدارات للسفريات والحج والعمرة.",
};

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  let images: Awaited<ReturnType<typeof prisma.galleryImage.findMany>> = [];
  try {
    images = await prisma.galleryImage.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
  } catch (err) {
    console.warn("GalleryPage DB fallback used:", err);
  }

  if (images.length === 0) {
    images = [
      { id: "g1", title: "واجهة مكتب مدارات", category: "مقر الشركة", imageUrl: "/images/office/storefront.jpg", sortOrder: 1, createdAt: new Date() },
      { id: "g2", title: "استقبال العملاء", category: "مقر الشركة", imageUrl: "/images/office/reception.jpg", sortOrder: 2, createdAt: new Date() },
      { id: "g3", title: "شعار مدارات", category: "مقر الشركة", imageUrl: "/images/office/logo-wall.jpg", sortOrder: 3, createdAt: new Date() },
      { id: "g4", title: "صالة المكتب", category: "مقر الشركة", imageUrl: "/images/office/interior-map.jpg", sortOrder: 4, createdAt: new Date() },
      { id: "g5", title: "ركن الضيافة", category: "مقر الشركة", imageUrl: "/images/office/lounge.jpg", sortOrder: 5, createdAt: new Date() },
    ];
  }

  return (
    <div>
      <section className="bg-brand-gradient text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-[#F97316] text-sm font-bold">
            معرض الصور
          </span>
          <h1 className="text-3xl sm:text-5xl font-black">لقطات من عالم السفر والضيافة</h1>
          <p className="text-blue-100 text-lg max-w-2xl">
            مجموعة صور متجددة يمكن إدارتها وتحديثها مباشرة من لوحة تحكم مدارات.
          </p>
        </div>
      </section>

      <section className="py-16 bg-slate-50 min-h-[50vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {images.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center max-w-xl mx-auto text-slate-600">
              لم تتم إضافة صور إلى المعرض بعد.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {images.map((img) => (
                <figure
                  key={img.id}
                  className="group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                    <img
                      src={img.imageUrl}
                      alt={img.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <figcaption className="p-4 flex items-center justify-between gap-3">
                    <span className="font-bold text-slate-900 text-sm">{img.title}</span>
                    <span className="shrink-0 px-2.5 py-1 rounded-full bg-blue-50 text-[#0B3B8C] text-xs font-semibold">
                      {img.category}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
