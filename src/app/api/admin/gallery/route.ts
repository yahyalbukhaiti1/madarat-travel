import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { z } from "zod";

const createGallerySchema = z.object({
  title: z.string().trim().min(2, "عنوان الصورة مطلوب").max(160),
  category: z.string().trim().min(2).max(80).default("عام"),
  imageUrl: z.string().trim().min(1, "رابط الصورة مطلوب").max(500),
  sortOrder: z.coerce.number().int().default(0),
});

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  }

  const images = await prisma.galleryImage.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return NextResponse.json({ images });
}

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = createGallerySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "يرجى إدخال عنوان وصورة صالحة" }, { status: 400 });
    }

    const image = await prisma.galleryImage.create({
      data: parsed.data,
    });

    return NextResponse.json({ image }, { status: 201 });
  } catch (err) {
    console.error("Gallery create error:", err);
    return NextResponse.json({ error: "تعذر إضافة الصورة للمعرض" }, { status: 500 });
  }
}
