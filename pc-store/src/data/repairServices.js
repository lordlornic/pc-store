export const repairCategories = [
  { id: "cleaning", title: "تنظيف وصيانة" },
  { id: "diagnostic", title: "فحص وتشخيص" },
  { id: "repair", title: "إصلاح مشاكل" },
];

export const repairServices = [
  // تنظيف وصيانة
  {
    id: "deep-cleaning",
    category: "cleaning",
    title: "تنظيف شامل",
    description: "تنظيف الغبار من القطع والمراوح والمناطق الداخلية وتحسين تدفق الهواء.",
    price: 75,
  },
  {
    id: "dust-cleaning",
    category: "cleaning",
    title: "تنظيف الغبار",
    description: "إزالة الغبار وتنظيف الجهاز من الداخل بشكل أساسي.",
    price: 40,
  },
  {
    id: "thermal-paste",
    category: "cleaning",
    title: "تغيير المعجون الحراري",
    description: "تغيير المعجون الحراري للمعالج وتنظيف سطح التلامس وتحسين انتقال الحرارة.",
    price: 40,
  },
  {
    id: "thermal-pads",
    category: "cleaning",
    title: "تغيير Thermal Pads",
    description: "استبدال الثيرمل باد لكرت الشاشة أو اللوحة الأم لتحسين التبريد.",
    price: 45,
  },
  {
    id: "cable-management",
    category: "cleaning",
    title: "ترتيب الكيابل",
    description: "ترتيب وتنظيم كيابل الجهاز لتحسين الشكل وتدفق الهواء.",
    price: 10,
  },
  {
    id: "fan-cleaning",
    category: "cleaning",
    title: "تنظيف المراوح",
    description: "تنظيف مراوح الكيس والمبرد من الغبار المتراكم.",
    price: 30,
  },

  // فحص وتشخيص
  {
    id: "diagnosis",
    category: "diagnostic",
    title: "معرفة مشكلة الجهاز",
    description: "فحص الجهاز وتحديد المشكلة وإخبارك بما يحتاجه قبل بدء الإصلاح.",
    price: 15,
    diagnostic: true,
  },
  {
    id: "overheating",
    category: "diagnostic",
    title: "فحص الحرارة",
    description: "فحص درجات حرارة المعالج وكرت الشاشة ومكونات الجهاز وتحديد أي ارتفاع غير طبيعي.",
    price: 20,
  },
  {
    id: "performance",
    category: "diagnostic",
    title: "فحص الأداء",
    description: "فحص أداء الجهاز واكتشاف أسباب انخفاض الأداء أو التقطيع.",
    price: 25,
  },
  {
    id: "stress-test",
    category: "diagnostic",
    title: "اختبار ضغط",
    description: "اختبار استقرار المعالج وكرت الشاشة تحت الحمل الكامل.",
    price: 30,
  },
  {
    id: "psu-check",
    category: "diagnostic",
    title: "فحص مزود الطاقة",
    description: "التأكد من كفاءة وسلامة مزود الطاقة وقدرته على تغذية الجهاز.",
    price: 25,
  },
  {
    id: "storage-check",
    category: "diagnostic",
    title: "فحص التخزين",
    description: "فحص صحة الهارد أو SSD واكتشاف القطاعات التالفة.",
    price: 20,
  },

  // إصلاح مشاكل
  {
    id: "windows-issues",
    category: "repair",
    title: "مشاكل ويندوز",
    description: "حل مشاكل نظام التشغيل العامة والأخطاء المتكررة.",
    price: 35,
  },
  {
    id: "drivers",
    category: "repair",
    title: "تحديث التعريفات",
    description: "تثبيت وتحديث تعريفات القطع لأفضل توافق وأداء.",
    price: 25,
  },
  {
    id: "format",
    category: "repair",
    title: "تهنيق وتثبيت النظام",
    description: "تهنيق الجهاز وتثبيت نظام تشغيل جديد مع التعريفات الأساسية.",
    price: 45,
  },
  {
    id: "bsod",
    category: "repair",
    title: "حل الشاشة الزرقاء",
    description: "تشخيص وحل أسباب الشاشة الزرقاء المتكررة.",
    price: 40,
  },
  {
    id: "boot-issues",
    category: "repair",
    title: "مشاكل الإقلاع",
    description: "حل مشاكل عدم إقلاع الجهاز أو التعليق عند بدء التشغيل.",
    price: 40,
  },
  {
    id: "bios-issues",
    category: "repair",
    title: "مشاكل BIOS",
    description: "ضبط أو تحديث إعدادات BIOS وحل مشاكلها.",
    price: 45,
  },
];