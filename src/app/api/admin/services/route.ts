import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { serviceSchema } from "@/lib/validation";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  }

  const services = await prisma.service.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });
  return NextResponse.json({ services });
}

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = serviceSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "يرجى التحقق من بيانات الخدمة", issues: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const service = await prisma.service.create({
      data: {
        slug: parsed.data.slug,
        title: parsed.data.title,
        shortDesc: parsed.data.shortDesc,
        description: parsed.data.description,
        icon: parsed.data.icon,
        imageUrl: parsed.data.imageUrl,
        features: JSON.stringify(parsed.data.features),
        isActive: parsed.data.isActive,
        sortOrder: parsed.data.sortOrder,
      },
    });

    return NextResponse.json({ service }, { status: 201 });
  } catch (err) {
    console.error("Create service error:", err);
    return NextResponse.json(
      { error: "تعذر إضافة الخدمة. تأكد من عدم تكرار الرابط المختصر." },
      { status: 500 }
    );
  }
}
