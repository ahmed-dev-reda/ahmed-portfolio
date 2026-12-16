/**
 * Copy + data for the portfolio page.
 * Prose that mixes Arabic text with Latin tech names uses `Chunk` entries so the
 * `RichText` helper can mark them as LTR code spans.
 */

import { FaFacebook, FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa6";

export type Chunk = string | { mono: string };

export const site = {
  nameAr: "أحمد رضا",
  role: "مطور مواقع",
  email: "ahmed-dev-reda@gmail.com",
} as const;

export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: "نبذة عني", href: "#about" },
  { label: "المهارات", href: "#skills" },
  { label: "المشاريع", href: "#projects" },
  { label: "الأسئلة الشائعة", href: "#faq" },
];

export const navCta: NavLink = { label: "تواصل معي", href: "#contact" };

export const hero = {
  title: "أحمد ",

  description:
    "ببني مواقع وأنظمة عملية وسريعة، وبركّز على كتابة كود نضيف وحلول تقدر تكبر وتستمر مع الوقت.",
  primaryCta: "استعرض المشاريع",
  secondaryCta: "تواصل معي",
} as const;

export const about = {
  title: "أحوّل الأفكار إلى تجارب رقمية مميزة",
  photo: {
    src: "/profile.jpg",
    alt: "صورة أحمد رضا",
  },
  points: [
    {
      lead: "أحب بناء الأشياء وصناعة الأفكار.",
      body: [
        "أنا أحمد رضا، أسعى إلى تحويل الأفكار إلى مواقع وتطبيقات عملية تقدم حلولًا حقيقية وتسهّل حياة المستخدمين.",
      ],
    },
    {
      lead: "أهتم بالتفاصيل وجودة التجربة.",
      body: [
        "أحرص على تقديم أعمال تتميز بالبساطة والوضوح وسهولة الاستخدام، مع الاهتمام بأدق التفاصيل لتوفير تجربة مريحة ومميزة.",
      ],
    },
    {
      lead: "التعلّم والتطوير جزء من رحلتي.",
      body: [
        "أؤمن بأن التطور المستمر هو أساس النجاح، لذلك أحرص على اكتساب خبرات جديدة والعمل على مشاريع تساعدني على تنمية مهاراتي وتحويل طموحاتي إلى إنجازات.",
      ],
    },
  ] satisfies { lead: string; body: Chunk[] }[],
  toolsLabel: "مهاراتي",
  card: {
    goal: {
      label: "الهدف المهني",
      value: [
        "أسعى إلى بناء مسيرة مهنية ناجحة، والمشاركة في تنفيذ مشاريع مميزة، واكتساب الخبرات التي تساعدني على تقديم أعمال ذات قيمة وتأثير حقيقي.",
      ] satisfies Chunk[],
    },
  },
} as const;

export const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React.js",
  "Next.js",
  "Tailwind CSS",
  "Redux Toolkit",
  "Zustand",
  "Framer Motion",
  "shadcn/ui",
  "Supabase",
  "Prisma",
  "PostgreSQL",
  "REST APIs",
  "Authentication",
  "File Uploads",
  "Zod",
  "React Hook Form",
  "Git",
  "GitHub",
  "VS Code",
] as const;

export type Project = {
  id: string;
  title: string;
  tag: string;
  image: string;
  imageAlt: string;
  description: string;
  featuresTitle: string;
  columns: 1 | 2;
  features: string[];
  tech: string[];
};

export const projects = {
  title: "أهم المشاريع التي قمت ببنائها.",
  items: [
    {
      id: "golden-glaze-donuts",
      title: "Golden Glaze Donuts",
      tag: "E-commerce Website",
      image: "/projects_images/golden-glaze.jpeg",
      imageAlt: "واجهة متجر Golden Glaze Donuts",
      description:
        "متجر إلكتروني متخصص في بيع الدونات، يوفر تجربة تسوق سهلة وسريعة باللغة العربية، مع لوحة تحكم إدارية متكاملة لإدارة الطلبات والأصناف والعملاء.",
      featuresTitle: "أبرز المميزات",
      columns: 2,
      features: [
        "عرض أصناف الدونات بشكل ديناميكي",
        "سلة تسوق تفاعلية",
        "نظام إتمام ومتابعة الطلبات",
        "لوحة تحكم إدارية متكاملة",
        "إدارة بيانات العملاء",
        "الدفع النقدي والتحويل عبر انستاباي",
        "إشعارات الطلبات الجديدة عبر تليجرام",
      ],
      tech: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "Zustand",
        "Redux Toolkit",
        "React Hook Form",
        "Zod",
        "Recharts",
        "Leaflet",
        "Motion",
      ],
    },
  ] satisfies Project[],
} as const;

export const faq = {
  title: "كل ما تحتاج معرفته قبل أن نبدأ",
  description:
    "إجابات عن طريقة العمل، ومراحل تنفيذ المشاريع، وكيفية التعاون لتحقيق أفضل النتائج.",
  items: [
    {
      question: "كيف تبدأ العمل على مشروع جديد؟",
      answer: [
        "أبدأ بفهم فكرتك واحتياجاتك، ثم نحدد الأهداف والتفاصيل المطلوبة، ونضع تصورًا واضحًا لشكل المشروع ومراحل تنفيذه قبل البدء.",
      ] satisfies Chunk[],
    },
    {
      question: "هل يمكن تنفيذ مشروع وفق تصميم أو فكرة خاصة بي؟",
      answer: [
        "بالتأكيد، أستطيع العمل وفق تصميم جاهز أو فكرة مبدئية، مع الاهتمام بالتفاصيل وتحويل رؤيتك إلى مشروع متكامل يحقق أهدافك.",
      ] satisfies Chunk[],
    },
    {
      question: "كيف تضمن جودة المشروع وسهولة استخدامه؟",
      answer: [
        "أهتم بتقديم تجربة استخدام بسيطة ومريحة، مع مراجعة جميع التفاصيل واختبار المشروع للتأكد من عمله بالشكل المطلوب على مختلف الأجهزة.",
      ] satisfies Chunk[],
    },
    {
      question: "كم يستغرق تنفيذ المشروع؟",
      answer: [
        "تختلف مدة التنفيذ حسب حجم المشروع ومتطلباته، ويتم الاتفاق على جدول زمني واضح بعد فهم التفاصيل وتحديد نطاق العمل.",
      ] satisfies Chunk[],
    },
    {
      question: "كيف يمكنني التواصل معك بخصوص فرصة عمل أو مشروع؟",
      answer: [
        "يمكنك التواصل معي من خلال نموذج التواصل الموجود بالأسفل، وإرسال تفاصيل المشروع أو فرصة العمل، وسأكون سعيدًا بمناقشة التفاصيل معك.",
      ] satisfies Chunk[],
    },
  ] satisfies { question: string; answer: Chunk[] }[],
} as const;

export const contact = {
  title: "هل لديك مشروع أو فرصة عمل مناسبة؟",
  fields: {
    name: { label: "الاسم", placeholder: "اكتب اسمك الكامل" },
    email: { label: "البريد الإلكتروني", placeholder: "name@domain.com" },
    message: {
      label: "تفاصيل الرسالة",
      placeholder: "نبذة مختصرة عن الفرصة أو المشروع...",
    },
  },
  submit: "إرسال الرسالة",
  success: "تم إرسال رسالتك بنجاح، سأرد عليك في أقرب وقت.",
} as const;

export const footer = {
  links: [
    { label: "نبذة عني", href: "#about" },
    { label: "المهارات", href: "#skills" },
    { label: "المشاريع", href: "#projects" },
    { label: "الأسئلة الشائعة", href: "#faq" },
    { label: "تواصل معي", href: "#contact" },
  ],
  githubUrl: "https://github.com/ahmed-dev-reda",
  linkedinUrl: "https://www.linkedin.com/in/ahmed-reda-a41b49435/",
  socialLinks: [
    {
      label: "YouTube",
      icon: FaYoutube,
      href: "https://www.youtube.com/@ahmed-dev-reda",
    },
    {
      label: "TikTok",
      icon: FaTiktok,
      href: "https://www.tiktok.com/@ahmed.dev.reda",
    },
    {
      label: "Instagram",
      icon: FaInstagram,
      href: "https://www.instagram.com/ahmed.dev.reda",
    },
    {
      label: "Facebook",
      icon: FaFacebook,
      href: "https://www.facebook.com/ahmed.dev.reda",
    },
  ],
  copyright: "© 2026 أحمد رضا.",
  backToTop: "العودة للأعلى",
} as const;
