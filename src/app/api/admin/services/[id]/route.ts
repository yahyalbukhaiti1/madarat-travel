import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { serviceSchema } from "@/lib/validation";

export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = await req.json();
    const parsed = serviceSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "يرجى التحقق من بيانات الخدمة", issues: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const service = await prisma.service.update({
      where: { id },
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

    return NextResponse.json({ service });
  } catch (err) {
    console.error("Update service error:", err);
    return NextResponse.json({ error: "تعذر تحديث الخدمة" }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    await prisma.service.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Delete service error:", err);
    return NextResponse.json({ error: "تعذر حذف الخدمة" }, { status: 500 });
  }
}
