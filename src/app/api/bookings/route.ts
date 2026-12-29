import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { bookingRequestSchema } from "@/lib/validation";
import { generateReferenceCode } from "@/lib/format";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = bookingRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "يرجى التحقق من البيانات المدخلة",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const referenceCode = generateReferenceCode();

    const booking = await prisma.bookingRequest.create({
      data: {
        referenceCode,
        fullName: data.fullName,
        phone: data.phone,
        serviceType: data.serviceType,
        serviceId: data.serviceId || null,
        packageId: data.packageId || null,
        destination: data.destination,
        travelDate: data.travelDate,
        travelersCount: data.travelersCount,
        details: data.details || "",
        status: "NEW",
      },
      select: {
        id: true,
        referenceCode: true,
        fullName: true,
        serviceType: true,
        destination: true,
        travelDate: true,
        status: true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      {
        message: "تم استلام طلب الحجز بنجاح. سيتواصل معك فريق مدارات في أقرب وقت.",
        booking,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Booking creation error:", err);
    return NextResponse.json(
      { error: "حدث خطأ أثناء إرسال الطلب، يرجى المحاولة لاحقاً." },
      { status: 500 }
    );
  }
}
