export const APP_CONFIG = {
  name: "Города и Реки",
  owner: "Ольга Монаенкова",
  domain: "gorodareki.ru",
  defaultLocale: "ru" as const,
  locales: ["ru", "en", "zh", "de"] as const,
  localeLabels: {
    ru: { label: "Русский", flag: "🇷🇺" },
    en: { label: "English", flag: "🇬🇧" },
    zh: { label: "中文", flag: "🇨🇳" },
    de: { label: "Deutsch", flag: "🇩🇪" },
  },
  pagination: {
    toursPerPage: 12,
    articlesPerPage: 9,
    bookingsPerPage: 20,
    reviewsPerPage: 20,
  },
  upload: {
    maxFileSize: 10 * 1024 * 1024, // 10MB
    allowedImageTypes: ["image/jpeg", "image/png", "image/webp", "image/avif"],
    allowedVideoTypes: ["video/mp4", "video/webm"],
    imageSizes: {
      thumbnail: { width: 300, height: 200 },
      medium: { width: 800, height: 600 },
      large: { width: 1920, height: 1080 },
    },
  },
  ai: {
    maxTokens: 4096,
    temperature: 0.7,
    model: "gpt-4o",
    streaming: true,
  },
  seo: {
    siteName: "Города и Реки — Ольга Монаенкова",
    separator: " | ",
    defaultOgImage: "/images/og-default.jpg",
  },
  contact: {
    phone: "",
    email: "",
    whatsapp: "",
    telegram: "",
    vk: "",
  },
  social: {
    instagram: "",
    facebook: "",
    youtube: "",
  },
  features: {
    enableChatbot: true,
    enableReviews: true,
    enableNewsletter: true,
    enableABTesting: true,
    enablePushNotifications: false,
    enableOnlinePayment: false,
  },
} as const;

export type AppConfig = typeof APP_CONFIG;
