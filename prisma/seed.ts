import { PrismaClient } from "@prisma/client";
import crypto from "crypto";

const prisma = new PrismaClient();

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

async function main() {
  // 1. Default Site Settings (only real client-provided info; empty fields left editable)
  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      companyName: "مدارات",
      companyTag: "للسفريات وخدمات الحج والعمرة",
      description:
        "شركة مدارات للسفريات وخدمات الحج والعمرة؛ نقدم خدمات سفر متكاملة بعناية واحترافية تشمل تنظيم رحلات الحج والعمرة، إصدار تذاكر الطيران، السفريات الداخلية والخارجية، النقل والمواصلات، وتجهيز البرامج السياحية.",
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
    },
  });

  // 2. Initial Admin User (updates existing admin email in place without duplicating or resetting password)
  const adminEmail = process.env.ADMIN_INITIAL_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_INITIAL_PASSWORD;

  if (!adminEmail) {
    console.warn("Skipping initial admin user setup: ADMIN_INITIAL_EMAIL is not set.");
  } else {
    const existingByNewEmail = await prisma.adminUser.findUnique({
      where: { email: adminEmail },
    });

    if (!existingByNewEmail) {
      const existingAdmin = await prisma.adminUser.findFirst({
        where: { role: "ADMIN" },
        orderBy: { createdAt: "asc" },
      });

      if (existingAdmin) {
        await prisma.adminUser.update({
          where: { id: existingAdmin.id },
          data: { email: adminEmail },
        });
        console.log("Updated existing admin email in place (password unchanged).");
      } else if (adminPassword) {
        if (adminPassword.length < 10) {
          throw new Error("ADMIN_INITIAL_PASSWORD must be at least 10 characters long.");
        }
        await prisma.adminUser.create({
          data: {
            email: adminEmail,
            name: "مدير النظام",
            passwordHash: hashPassword(adminPassword),
            role: "ADMIN",
          },
        });
      } else {
        console.warn("Skipping initial admin creation: ADMIN_INITIAL_PASSWORD is not set.");
      }
    }
  }

  // 3. Core Services (6 distinct services with unique high-res photography)
  const services = [
    {
      slug: "hajj-umrah",
      title: "الحج والعمرة",
      shortDesc: "تنظيم متكامل لرحلات الحج والعمرة مع المتابعة والتوجيه الميداني لراحة ضيوف الرحمن.",
      description:
        "نحرص في مدارات على تيسير رحلتك الإيمانية إلى مكة المكرمة والمدينة المنورة بكل عناية واطمئنان. تشمل خدماتنا تنسيق إجراءات السفر، خيارات الإقامة المناسبة، والنقل المريح بين المشاعر والمدينتين المقدستين، مع فريق متابعة يرافقك بخطوات واضحة قبل وأثناء الرحلة.",
      icon: "landmark",
      imageUrl: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1200&q=85",
      features: JSON.stringify([
        "تنسيق إجراءات ومتطلبات رحلات العمرة والحج",
        "خيارات إقامة متنوعة قريبة من الحرمين",
        "ترتيب النقل المريح بين مكة المكرمة والمدينة المنورة",
        "متابعة مستمرة واستشارات قبل وأثناء السفر",
      ]),
      sortOrder: 1,
    },
    {
      slug: "flight-tickets",
      title: "تذاكر الطيران",
      shortDesc: "خدمات حجز وإصدار تذاكر الطيران للرحلات الداخلية والدولية بخيارات متعددة ومرنة.",
      description:
        "نوفر لك خيارات مناسبة للبحث عن أفضل خطوط السفر والمسارات المتاحة للرحلات الداخلية والدولية. نساعدك في مقارنة المواعيد والأسعار واختيار التذكرة الأنسب لجدولك وميزانيتك، مع دعم سريع لتعديلات الحجز أو الاستفسارات.",
      icon: "plane",
      imageUrl: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=85",
      features: JSON.stringify([
        "حجز وإصدار تذاكر للرحلات الداخلية والخارجية",
        "مساعدة في مقارنة المسارات والمواعيد المتاحة",
        "خيارات مرنة للأفراد والعائلات والمجموعات",
        "متابعة استفسارات التعديل والإلغاء حسب سياسة الناقل",
      ]),
      sortOrder: 2,
    },
    {
      slug: "international-travel",
      title: "السفريات الخارجية",
      shortDesc: "تنظيم رحلات السفر الدولية وتجهيز المتطلبات الأساسية لرحلة سلسة ومنظمة.",
      description:
        "نقدم خدمات تنسيق السفريات الخارجية لمختلف الوجهات، بدءاً من التخطيط المبدئي واختيار المواعيد المناسبة، وحتى ترتيب التذاكر والإقامة والتنقلات، لتنطلق في رحلتك بثقة ووضوح.",
      icon: "globe",
      imageUrl: "/images/office/interior-map.jpg",
      features: JSON.stringify([
        "تخطيط متكامل للرحلات الخارجية للأفراد والعائلات",
        "إرشاد حول المتطلبات الأساسية للسفر لكل وجهة",
        "تنسيق التذاكر وخطط الوصول والمغادرة",
        "دعم وتواصل مستمر للإجابة عن استفساراتك",
      ]),
      sortOrder: 3,
    },
    {
      slug: "transport",
      title: "النقل الداخلي والخارجي",
      shortDesc: "خدمات نقل ومواصلات مريحة وآمنة عبر حافلات وسيارات مجهزة للرحلات والمسارات المختلفة.",
      description:
        "نهتم بتوفير حلول نقل موثوقة ومريحة تناسب رحلات الأفراد والعائلات والمجموعات، سواء للتنقلات الداخلية أو الرحلات البرية الخارجية، مع الالتزام بالمواعيد ومعايير الراحة والسلامة.",
      icon: "bus",
      imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=85",
      features: JSON.stringify([
        "رحلات نقل بري داخلي وخارجي منظمة",
        "مركبات وحافلات مريحة ومناسبة للمجموعات",
        "تنسيق مواعيد الانطلاق والاستقبال بدقة",
        "خيارات مناسبة للعائلات وضيوف الرحمن",
      ]),
      sortOrder: 4,
    },
    {
      slug: "tourism-trips",
      title: "الرحلات السياحية",
      shortDesc: "تجهيز برامج سياحية متوازنة تناسب العائلات والأفراد لقضاء أوقات ممتعة ومميزة.",
      description:
        "نساعدك في تصميم رحلتك السياحية بما يناسب اهتماماتك ووقتك وميزانيتك. من اختيار الوجهة وتنسيق الإقامة إلى ترتيب الأنشطة والتنقلات، نحرص على أن تكون كل رحلة تجربة مريحة ومنظمة.",
      icon: "palmtree",
      imageUrl: "/images/office/lounge.jpg",
      features: JSON.stringify([
        "تصميم برامج سياحية مخصصة للعائلات والأفراد",
        "ترتيب خيارات الإقامة والتنقلات السياحية",
        "اقتراح وجهات ومواسم سفر مناسبة",
        "تنظيم جداول الرحلات بوضوح ومرونة",
      ]),
      sortOrder: 5,
    },
    {
      slug: "travel-consultations",
      title: "خدمات السفر والاستشارات",
      shortDesc: "إرشادات وتوصيات عملية حول التخطيط للسفر والمتطلبات العامة والوجهات المناسبة.",
      description:
        "إذا كنت تخطط لرحلتك وتحتاج إلى توجيه واضح قبل اتخاذ القرار، يوفر لك فريق مدارات استشارات سفر عملية تساعدك في فهم الخيارات المتاحة وترتيب خطواتك بكل سهولة.",
      icon: "headphones",
      imageUrl: "/images/office/reception.jpg",
      features: JSON.stringify([
        "استشارات التخطيط الأولي للرحلات والسفر",
        "مساعدة في اختيار التوقيت والمسار الأنسب",
        "توضيح المتطلبات العامة قبل الحجز",
        "استجابة سريعة عبر الهاتف وواتساب",
      ]),
      sortOrder: 6,
    },
  ];

  for (const service of services) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: {},
      create: service,
    });
  }

  // 4. Sample editable travel offers (NO fake prices; price is null until admin sets it)
  const packages = [
    {
      slug: "umrah-program",
      title: "برنامج العمرة المتكامل",
      category: "الحج والعمرة",
      summary: "رحلة عمرة منظمة تشمل التنسيق والإرشاد وخيارات الإقامة والنقل بين مكة المكرمة والمدينة المنورة.",
      description:
        "نرتب لك برنامج عمرة متكامل يراعي الراحة والتنظيم. يتم تحديد التفاصيل النهائية والسعر حسب الموسم وتاريخ السفر وخيارات الإقامة المطلوبة بعد تواصلكم معنا.",
      destination: "مكة المكرمة والمدينة المنورة",
      duration: "حسب الاختيار",
      price: null,
      currency: "ر.ي",
      imageUrl: "https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=1200&q=85",
      inclusions: JSON.stringify([
        "تنسيق إجراءات السفر والعمرة",
        "خيارات إقامة قريبة من الحرمين",
        "تنقلات منظمة بين مكة والمدينة",
        "متابعة وإرشاد طوال فترة الرحلة",
      ]),
      isFeatured: true,
      sortOrder: 1,
    },
    {
      slug: "madinah-visit",
      title: "رحلة زيارة المدينة المنورة",
      category: "الحج والعمرة",
      summary: "ترتيبات سفر وإقامة مريحة لزيارة المسجد النبوي الشريف والمعالم الدينية في المدينة المنورة.",
      description:
        "برنامج مرن للأفراد والعائلات الراغبين في زيارة المدينة المنورة والاستمتاع بأجوائها الروحانية. تواصل معنا لتخصيص الموعد والمدة والسعر المناسب.",
      destination: "المدينة المنورة",
      duration: "حسب الاختيار",
      price: null,
      currency: "ر.ي",
      imageUrl: "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&w=1200&q=85",
      inclusions: JSON.stringify([
        "تنسيق النقل والمواصلات",
        "خيارات إقامة مناسبة للعائلات",
        "مرونة في اختيار تواريخ السفر",
      ]),
      isFeatured: true,
      sortOrder: 2,
    },
    {
      slug: "family-tourism",
      title: "باقات الرحلات السياحية العائلية",
      category: "سياحة",
      summary: "برامج سياحية قابلة للتخصيص بالكامل لتناسب العائلات وتمنحكم تجربة سفر منظمة ومريحة.",
      description:
        "صمم رحلتك العائلية بالطريقة التي تفضلها، مع فريقنا الذي يساعدك في اختيار الوجهة وتنسيق التذاكر والإقامة والتنقلات. يتم تحديد التكلفة بناءً على الوجهة وعدد المسافرين.",
      destination: "وجهات متعددة",
      duration: "قابلة للتخصيص",
      price: null,
      currency: "ر.ي",
      imageUrl: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=85",
      inclusions: JSON.stringify([
        "تنسيق تذاكر السفر",
        "ترتيب الإقامة المناسبة للعائلات",
        "خيارات تنقل واستقبال",
      ]),
      isFeatured: true,
      sortOrder: 3,
    },
  ];

  for (const pkg of packages) {
    await prisma.package.upsert({
      where: { slug: pkg.slug },
      update: {},
      create: pkg,
    });
  }

  // 5. Initial Gallery Images (distinct URLs)
  const existingGalleryCount = await prisma.galleryImage.count();
  if (existingGalleryCount === 0) {
    await prisma.galleryImage.createMany({
      data: [
        {
          title: "المسجد الحرام — مكة المكرمة",
          category: "الحج والعمرة",
          imageUrl: "https://images.unsplash.com/photo-1580418827493-f2b22c0a76cb?auto=format&fit=crop&w=1200&q=85",
          sortOrder: 1,
        },
        {
          title: "المسجد النبوي الشريف — المدينة المنورة",
          category: "الحج والعمرة",
          imageUrl: "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&w=1200&q=85",
          sortOrder: 2,
        },
        {
          title: "رحلات الطيران الدولية",
          category: "الطيران",
          imageUrl: "https://images.unsplash.com/photo-1529074963764-98f45c47344b?auto=format&fit=crop&w=1200&q=85",
          sortOrder: 3,
        },
        {
          title: "خدمات النقل والمواصلات",
          category: "النقل",
          imageUrl: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=85",
          sortOrder: 4,
        },
        {
          title: "وجهات سياحية مميزة",
          category: "السياحة",
          imageUrl: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=85",
          sortOrder: 5,
        },
        {
          title: "تجربة سفر متكاملة",
          category: "السياحة",
          imageUrl: "https://images.unsplash.com/photo-1500835556837-99ac94a94552?auto=format&fit=crop&w=1200&q=85",
          sortOrder: 6,
        },
      ],
    });
  }

  console.log("Seed completed successfully.");
  if (adminEmail) {
    console.log(`Admin login email configured: ${adminEmail}`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
