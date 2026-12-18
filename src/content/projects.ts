/**
 * ──────────────────────────────────────────────────────────────
 *  Portfolio — أضف مشاريعك هنا
 *
 *  لإضافة مشروع جديد: انسخ أي عنصر في المصفوفة وعدّل الحقول.
 *  - image:  ضع لقطة الشاشة في public/images/ واكتب مسارها (مثال: "/images/aurelia.jpg")
 *            إذا تركتها null يظهر تصميم بديل أنيق بدل الصورة.
 *  - url:    رابط الموقع التجريبي (يفتح في تبويب جديد)
 *  - accent: لون اللمسة على البطاقة عند عدم وجود صورة (اختياري)
 *
 *  ملاحظة: لا تُضاف هنا مشاريع أو عملاء غير حقيقيين.
 * ──────────────────────────────────────────────────────────────
 */

export type Project = {
  id: string;
  title: string;
  category: string; // يظهر بالإنجليزي غالباً: "Business Website"
  description: string;
  url: string;
  image: string | null;
  tags: string[];
  year?: string;
};





export const projects: Project[] = [
  {
    id: "aurelia-cafe",
    title: "Aurelia Café",
    category: "Business Website",
    description: "نموذج لموقع إلكتروني خاص بمشروع تجاري.",
    url: "https://aurelia-cafe-app.netlify.app/",
    image: null,
    tags: ["Website", "Business", "Responsive"],
  },
 
  {
    id: "mohammad-aya",
    title: "زفاف محمد وآية",
    category: "Digital Wedding Invitation",
    description: "دعوة زفاف إلكترونية بتصميم أنيق وتفاصيل تفاعلية.",
    url: "https://mohammad-aya.netlify.app/",
    image: null,
    tags: ["Digital Invitation", "Wedding", "Responsive"],
  },
  {
  id: "ahmad-tala",
  title: "زفاف أحمد وتالا",
  category: "Digital Wedding Invitation",
  description: "دعوة زفاف إلكترونية بتصميم أنيق وتفاصيل تفاعلية.",
  url: "https://ahmad-tala.netlify.app/",
  image: null,
  tags: ["Digital Invitation", "Wedding", "Responsive"],
},
    {
    id: "ali-esraa",
    title: "زفاف علي وإسراء",
    category: "Digital Wedding Invitation",
    description: "دعوة زفاف إلكترونية بتصميم أنيق وتفاصيل تفاعلية.",
    url: "https://ali-esraa.netlify.app/",
    image: null,
    tags: ["Digital Invitation", "Wedding", "Responsive"],
  },

    {
    id: "rami-noor",
    title: "زفاف رامي ونور",
    category: "Digital Wedding Invitation",
    description: "دعوة زفاف إلكترونية بتصميم أنيق وتفاصيل تفاعلية.",
    url: "https://rami-noor.netlify.app/",
    image: null,
    tags: ["Digital Invitation", "Wedding", "Responsive"],
  },
  
 
  {
    id: "osama-layan",
    title: "زفاف أسامة وليان",
    category: "Digital Wedding Invitation",
    description: "دعوة زفاف إلكترونية بتصميم أنيق وتفاصيل تفاعلية.",
    url: "https://osama-layan.netlify.app/",
    image: null,
    tags: ["Digital Invitation", "Wedding", "Responsive"],
  },

  {
    id: "ziad-doaa",
    title: "زفاف زياد ودعاء",
    category: "Digital Wedding Invitation",
    description: "دعوة زفاف إلكترونية بتصميم أنيق وتفاصيل تفاعلية.",
    url: "https://ziad-doaa.netlify.app/",
    image: null,
    tags: ["Digital Invitation", "Wedding", "Responsive"],
  },
  
   {
    id: "qusay-amal",
    title: "زفاف قُصي وأمل",
    category: "Digital Wedding Invitation",
    description: "دعوة زفاف إلكترونية بتصميم أنيق وتفاصيل تفاعلية.",
    url: "https://qusay-amal.netlify.app/",
    image: null,
    tags: ["Digital Invitation", "Wedding", "Responsive"],
  },
];

/** نص بطاقة "مشروع قادم" الظاهرة بعد آخر مشروع — عدّله أو احذف المصفوفة كاملة لإخفاء البطاقة */
export const upcomingSlot = {
  label: "Coming soon",
  title: "هذه المساحة لمشروعك القادم",
  text: "كل مشروع جديد أضيفه يظهر هنا. ممكن يكون موقعك أنت.",
};
