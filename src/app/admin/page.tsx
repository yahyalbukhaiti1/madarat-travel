import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";
import { AdminShell } from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const admin = await requireAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  const [bookings, services, packages, gallery, settings] = await Promise.all([
    prisma.bookingRequest.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.service.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] }),
    prisma.package.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] }),
    prisma.galleryImage.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] }),
    getSiteSettings(),
  ]);

  return (
    <AdminShell
      user={admin}
      initialBookings={bookings.map((b) => ({
        ...b,
        createdAt: b.createdAt.toISOString(),
        updatedAt: b.updatedAt.toISOString(),
      }))}
      initialServices={services.map((s) => ({
        ...s,
        createdAt: s.createdAt.toISOString(),
        updatedAt: s.updatedAt.toISOString(),
      }))}
      initialPackages={packages.map((p) => ({
        ...p,
        createdAt: p.createdAt.toISOString(),
        updatedAt: p.updatedAt.toISOString(),
      }))}
      initialGallery={gallery.map((g) => ({
        ...g,
        createdAt: g.createdAt.toISOString(),
      }))}
      initialSettings={{
        companyName: settings.companyName,
        companyTag: settings.companyTag,
        description: settings.description,
        phone1: settings.phone1,
        phone2: settings.phone2,
        whatsapp: settings.whatsapp,
        email: settings.email,
        address: settings.address,
        mapEmbedUrl: settings.mapEmbedUrl,
        workingHours: settings.workingHours,
        facebookUrl: settings.facebookUrl,
        instagramUrl: settings.instagramUrl,
        twitterUrl: settings.twitterUrl,
        tiktokUrl: settings.tiktokUrl,
        footerNote: settings.footerNote,
      }}
    />
  );
}
