import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { contactMessageSchema } from "@/lib/validation";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactMessageSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "يرجى التحقق من البيانات المدخلة",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const msg = await prisma.contactMessage.create({
      data: {
        fullName: parsed.data.fullName,
        phone: parsed.data.phone,
        subject: parsed.data.subject || "استفسار عام",
        message: parsed.data.message,
      },
      select: { id: true, createdAt: true },
    });

    return NextResponse.json(
      { message: "تم إرسال رسالتك بنجاح. شكراً لتواصلك معنا.", id: msg.id },
      { status: 201 }
    );
  } catch (err) {
    console.error("Contact message error:", err);
    return NextResponse.json(
      { error: "حدث خطأ أثناء إرسال الرسالة، يرجى المحاولة لاحقاً." },
      { status: 500 }
    );
  }
}
