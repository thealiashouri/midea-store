export type Lang = "fa" | "en";

export interface Product {
  id: string;
  name: { fa: string; en: string };
  description: { fa: string; en: string };
  category: string;
  price?: string;
  image?: string;
}

export interface OpeningHours {
  day: { fa: string; en: string };
  hours: string;
  closed?: boolean;
}

export interface ContactSubmission {
  id: string;
  name: string;
  phone: string;
  message: string;
  createdAt: string;
}

export interface StoreData {
  name: { fa: string; en: string; zh: string };
  tagline: { fa: string; en: string };
  description: { fa: string; en: string };
  phone: string;
  address: { fa: string; en: string };
  coordinates: { lat: number; lng: number };
  mapUrl: string;
  hours: OpeningHours[];
  products: Product[];
  features: { fa: string; en: string }[];
  social?: {
    wechat?: string;
    phone?: string;
  };
}

export const DEFAULT_STORE: StoreData = {
  name: {
    fa: "فروشگاه تخصصی میدیا شهرستان جینگ‌یانگ (دنگ‌جیاچیائو)",
    en: "Jingyang County Dangjiaqiao Midea Specialty Store",
    zh: "泾阳县挡驾桥美的专卖店",
  },
  tagline: {
    fa: "نمایندگی رسمی محصولات میدیا | لوازم خانگی هوشمند",
    en: "Official Midea Specialty Store | Smart Home Appliances",
  },
  description: {
    fa: "فروشگاه تخصصی میدیا در شهرستان جینگ‌یانگ، استان شاآنشی. عرضه‌کننده انواع کولر گازی، یخچال، ماشین لباسشویی، لوازم آشپزخانه و محصولات هوشمند میدیا با خدمات پس از فروش معتبر و نصب حرفه‌ای.",
    en: "Official Midea specialty store in Jingyang County, Shaanxi Province. Offering air conditioners, refrigerators, washing machines, kitchen appliances and smart home products with genuine after-sales service and professional installation.",
  },
  phone: "13992095789",
  address: {
    fa: "شهرستان جینگ‌یانگ، شیان‌یانگ، استان شاآنشی، چین (نزدیک مدرسه کادر کشاورزی شاآنشی)",
    en: "Jingyang County, Xianyang, Shaanxi Province, China (near Shaanxi Agricultural Cadre School)",
  },
  coordinates: { lat: 34.55383, lng: 108.93466 },
  mapUrl: "https://maps.app.goo.gl/nyex5QSBZkzmUdPJA",
  hours: [
    { day: { fa: "شنبه تا پنج‌شنبه", en: "Saturday – Thursday" }, hours: "09:00 – 19:00" },
    { day: { fa: "جمعه", en: "Friday" }, hours: "09:00 – 18:00" },
  ],
  products: [
    {
      id: "ac",
      name: { fa: "کولر گازی و اسپلیت", en: "Air Conditioners & Split Units" },
      description: {
        fa: "انواع کولر گازی اینورتر و معمولی میدیا با راندمان انرژی بالا و قابلیت هوشمند",
        en: "Inverter and conventional Midea ACs with high energy efficiency and smart features",
      },
      category: "cooling",
    },
    {
      id: "fridge",
      name: { fa: "یخچال و فریزر", en: "Refrigerators & Freezers" },
      description: {
        fa: "یخچال‌های ساید بای ساید، دوقلو و فریزرهای ایستاده میدیا",
        en: "Side-by-side, twin-door refrigerators and upright freezers",
      },
      category: "cooling",
    },
    {
      id: "washer",
      name: { fa: "ماشین لباسشویی", en: "Washing Machines" },
      description: {
        fa: "ماشین لباسشویی‌های درب از جلو، درب از بالا و لباسشویی-خشک‌کن میدیا",
        en: "Front-load, top-load and washer-dryer combos",
      },
      category: "laundry",
    },
    {
      id: "kitchen",
      name: { fa: "لوازم آشپزخانه", en: "Kitchen Appliances" },
      description: {
        fa: "هود، اجاق گاز، مایکروویو، ماشین ظرفشویی و لوازم کوچک میدیا",
        en: "Range hoods, cooktops, microwaves, dishwashers and small appliances",
      },
      category: "kitchen",
    },
    {
      id: "smart",
      name: { fa: "خانه هوشمند", en: "Smart Home" },
      description: {
        fa: "محصولات متصل به اینترنت و اکوسیستم هوشمند میدیا",
        en: "IoT-connected products and Midea smart ecosystem",
      },
      category: "smart",
    },
  ],
  features: [
    { fa: "نمایندگی رسمی میدیا", en: "Official Midea Authorized Dealer" },
    { fa: "نصب و راه‌اندازی حرفه‌ای", en: "Professional Installation" },
    { fa: "خدمات پس از فروش معتبر", en: "Genuine After-Sales Service" },
    { fa: "گارانتی اصلی کارخانه", en: "Original Factory Warranty" },
    { fa: "مشاوره تخصصی رایگان", en: "Free Expert Consultation" },
  ],
};
