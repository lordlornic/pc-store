export const buildCategories = [
  { id: "core", title: "قطع أساسية" },
  { id: "storage-cooling", title: "تخزين وتبريد" },
  { id: "graphics", title: "كروت الشاشة" },
];

export const buildServices = [
  // قطع أساسية
  {
    id: "install-cpu",
    category: "core",
    title: "تركيب معالج",
    description: "تركيب المعالج بعناية مع التأكد من صحة التوصيل والفتحات.",
    price: 35,
  },
  {
    id: "install-motherboard",
    category: "core",
    title: "تركيب لوحة أم",
    description: "تركيب اللوحة الأم كاملة داخل الكيس مع كل التوصيلات.",
    price: 60,
  },
  {
    id: "install-ram",
    category: "core",
    title: "تركيب رام",
    description: "تركيب ذاكرة الرام والتأكد من استقرارها وتشغيلها بالسرعة الصحيحة.",
    price: 15,
  },
  {
    id: "install-psu",
    category: "core",
    title: "تركيب مزود الطاقة",
    description: "تركيب الباور سبلاي وتوصيله بكل قطع الجهاز بأمان.",
    price: 30,
  },
  {
    id: "install-case",
    category: "core",
    title: "تركيب داخل كيس جديد",
    description: "نقل كل القطع من الكيس القديم وتركيبها بكيس جديد.",
    price: 70,
  },
  {
    id: "full-build",
    category: "core",
    title: "تجميع كامل من الصفر",
    description: "تجميع جهاز كامل بكل قطعه من البداية مع اختبار التشغيل.",
    price: 120,
  },
  {
    id: "cable-routing",
    category: "core",
    title: "تمديد وتنظيم الكيابل",
    description: "تمديد الكيابل بشكل مرتب واحترافي بعد التركيب.",
    price: 20,
  },

  // تخزين وتبريد
  {
    id: "install-ssd",
    category: "storage-cooling",
    title: "تركيب SSD / تخزين",
    description: "تركيب وحدة التخزين (SSD أو هارد) وربطها بالنظام.",
    price: 20,
  },
  {
    id: "install-second-storage",
    category: "storage-cooling",
    title: "إضافة تخزين ثانوي",
    description: "تركيب وحدة تخزين إضافية بجانب الوحدة الأساسية.",
    price: 20,
  },
  {
    id: "install-air-cooler",
    category: "storage-cooling",
    title: "تركيب مبرد هوائي",
    description: "تركيب المبرد الهوائي وضبطه لأفضل أداء تبريد.",
    price: 30,
  },
  {
    id: "install-liquid-cooler",
    category: "storage-cooling",
    title: "تركيب مبرد مائي",
    description: "تركيب المبرد المائي وتوصيله بشكل آمن مع اختبار التسريب.",
    price: 50,
    bundle: {
      note: "أضف تنظيف شامل مع هذي الخدمة واحصل عليه بسعر مخفض.",
    },
  },
  {
    id: "install-case-fans",
    category: "storage-cooling",
    title: "تركيب مراوح إضافية",
    description: "تركيب مراوح تبريد إضافية بالكيس لتحسين تدفق الهواء.",
    price: 20,
  },
  {
    id: "fan-controller",
    category: "storage-cooling",
    title: "تركيب هب تحكم بالمراوح",
    description: "تركيب وحدة تحكم بسرعة المراوح وربطها بالنظام.",
    price: 25,
  },

  // كروت الشاشة
  {
    id: "install-gpu",
    category: "graphics",
    title: "تركيب كرت شاشة",
    description: "تركيب وتوصيل كرت الشاشة والتأكد من عمله وتعريفاته بشكل صحيح.",
    price: 30,
  },
  {
    id: "gpu-support-bracket",
    category: "graphics",
    title: "تركيب دعامة كرت الشاشة",
    description: "تركيب دعامة لمنع ترهل كرت الشاشة الثقيل مع الوقت.",
    price: 15,
  },
  {
    id: "gpu-upgrade",
    category: "graphics",
    title: "ترقية كرت الشاشة",
    description: "إزالة الكرت القديم وتركيب الجديد مع تحديث التعريفات.",
    price: 35,
  },
];

// عرض مرتبط: مبرد مائي + تنظيف شامل بسعر مخفض
export const bundleOffers = [
  {
    id: "cooler-cleaning-bundle",
    requiredServiceIds: ["install-liquid-cooler"],
    addOnServiceId: "deep-cleaning",
    addOnSource: "repair",
    addOnTitle: "تنظيف شامل",
    addOnPrice: 45,
    originalAddOnPrice: 75,
  },
];
