import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { packageSchema } from "@/lib/validation";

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
    const parsed = packageSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "يرجى التحقق من بيانات الباقة", issues: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const priceVal =
      parsed.data.price === "" || parsed.data.price === undefined || parsed.data.price === null
        ? null
        : Number(parsed.data.price);

    const pkg = await prisma.package.update({
      where: { id },
      data: {
        slug: parsed.data.slug,
        title: parsed.data.title,
        category: parsed.data.category,
        summary: parsed.data.summary,
        description: parsed.data.description,
        destination: parsed.data.destination,
        duration: parsed.data.duration || "",
        price: Number.isNaN(priceVal) ? null : priceVal,
        currency: parsed.data.currency || "ر.ي",
        imageUrl: parsed.data.imageUrl,
        inclusions: JSON.stringify(parsed.data.inclusions),
        isFeatured: parsed.data.isFeatured,
        isActive: parsed.data.isActive,
        sortOrder: parsed.data.sortOrder,
      },
    });

    return NextResponse.json({ package: pkg });
  } catch (err) {
    console.error("Update package error:", err);
    return NextResponse.json({ error: "تعذر تحديث الباقة" }, { status: 500 });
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
    await prisma.package.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Delete package error:", err);
    return NextResponse.json({ error: "تعذر حذف الباقة" }, { status: 500 });
  }
}
