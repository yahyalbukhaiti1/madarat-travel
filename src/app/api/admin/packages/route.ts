import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { packageSchema } from "@/lib/validation";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  }

  const packages = await prisma.package.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return NextResponse.json({ packages });
}

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  }

  try {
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

    const pkg = await prisma.package.create({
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

    return NextResponse.json({ package: pkg }, { status: 201 });
  } catch (err) {
    console.error("Create package error:", err);
    return NextResponse.json(
      { error: "تعذر إضافة الباقة. تأكد من عدم تكرار الرابط المختصر." },
      { status: 500 }
    );
  }
}
