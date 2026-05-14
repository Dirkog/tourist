import { z } from "zod";

export const LocalizedStringSchema = z.object({
  ru: z.string(),
  en: z.string(),
  zh: z.string(),
  de: z.string(),
});

export const LocalizedArraySchema = z.object({
  ru: z.array(z.string()),
  en: z.array(z.string()),
  zh: z.array(z.string()),
  de: z.array(z.string()),
});

export const TourTypeSchema = z.enum(["BEACH", "EXCURSION", "ACTIVE", "CRUISE", "WEDDING", "FAMILY", "ROMANTIC", "VIP"]);
export const GroupTypeSchema = z.enum(["GROUP", "INDIVIDUAL", "BOTH"]);
export const StatusSchema = z.enum(["DRAFT", "PUBLISHED", "SCHEDULED", "ARCHIVED"]);
export const CategorySchema = z.enum(["NEWS", "STORIES", "TIPS", "GUIDES", "LIFEHACKS"]);
export const TemplateTypeSchema = z.enum(["PAGE", "ARTICLE", "TOUR_CARD", "HERO"]);
export const BookingStatusSchema = z.enum(["NEW", "IN_PROGRESS", "COMPLETED", "ARCHIVED"]);

export const TourDaySchema = z.object({
  day: z.number().min(1),
  title: LocalizedStringSchema,
  description: LocalizedStringSchema,
  images: z.array(z.string()).optional(),
});

export const TourSchema = z.object({
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/),
  title: LocalizedStringSchema,
  description: LocalizedStringSchema,
  country: z.string().min(1),
  city: z.string().optional(),
  type: z.array(TourTypeSchema).min(1),
  startDate: z.string().datetime().optional().or(z.literal("")),
  endDate: z.string().datetime().optional().or(z.literal("")),
  duration: z.number().min(1),
  price: z.number().min(0),
  oldPrice: z.number().min(0).optional(),
  currency: z.string().default("RUB"),
  included: LocalizedArraySchema,
  excluded: LocalizedArraySchema,
  program: z.array(TourDaySchema),
  whatToTake: LocalizedArraySchema,
  difficulty: z.number().min(1).max(5).default(1),
  groupType: GroupTypeSchema.default("BOTH"),
  maxPeople: z.number().min(1).optional(),
  images: z.array(z.string()),
  video: z.string().optional(),
  isHot: z.boolean().default(false),
  isNew: z.boolean().default(false),
  isPremium: z.boolean().default(false),
  isBestSeller: z.boolean().default(false),
  templateId: z.string().optional(),
  status: StatusSchema.default("DRAFT"),
});

export const ArticleSchema = z.object({
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/),
  title: LocalizedStringSchema,
  subtitle: LocalizedStringSchema.optional(),
  excerpt: LocalizedStringSchema,
  content: z.any(),
  coverImage: z.string().optional(),
  category: CategorySchema,
  tags: z.array(z.string()).default([]),
  templateId: z.string().optional(),
  status: StatusSchema.default("DRAFT"),
  publishedAt: z.string().datetime().optional().or(z.literal("")),
  readTime: z.number().default(0),
  allowComments: z.boolean().default(true),
});

export const PageSchema = z.object({
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/),
  title: LocalizedStringSchema,
  content: z.array(z.any()).default([]),
  templateId: z.string().optional(),
  isSystem: z.boolean().default(false),
  status: StatusSchema.default("DRAFT"),
});

export const TemplateSchema = z.object({
  name: z.string().min(1),
  type: TemplateTypeSchema,
  description: z.string().optional(),
  thumbnail: z.string().optional(),
  config: z.record(z.any()).default({}),
  styles: z.record(z.any()).default({}),
  isDefault: z.boolean().default(false),
  isCustom: z.boolean().default(false),
});

export const BookingSchema = z.object({
  name: z.string().min(1, "Имя обязательно"),
  phone: z.string().min(5, "Телефон обязателен"),
  email: z.string().email().optional().or(z.literal("")),
  contactMethod: z.enum(["whatsapp", "telegram", "phone", "email"]).default("whatsapp"),
  country: z.string().optional(),
  dates: z.string().optional(),
  people: z.number().min(1).optional(),
  budget: z.string().optional(),
  comment: z.string().optional(),
  tourId: z.string().optional(),
});

export const ReviewSchema = z.object({
  name: z.string().min(1),
  text: z.string().min(10),
  rating: z.number().min(1).max(5),
  photo: z.string().optional(),
  tourId: z.string().optional(),
});

export const SeoSchema = z.object({
  metaTitle: LocalizedStringSchema,
  metaDescription: LocalizedStringSchema,
  keywords: LocalizedArraySchema,
  ogImage: z.string().optional(),
});

export const SiteSettingsSchema = z.object({
  siteName: LocalizedStringSchema,
  description: LocalizedStringSchema,
  logo: z.string().optional(),
  favicon: z.string().optional(),
  defaultTemplateId: z.string().optional(),
  contacts: z.record(z.any()).default({}),
  seo: z.record(z.any()).default({}),
  languages: z.array(z.string()).default(["ru", "en", "zh", "de"]),
  defaultLanguage: z.string().default("ru"),
  notifications: z.record(z.any()).default({}),
  analytics: z.record(z.any()).default({}),
});

export const LoginSchema = z.object({
  email: z.string().email("Введите корректный email"),
  password: z.string().min(6, "Минимум 6 символов"),
  totpCode: z.string().length(6).optional(),
});

export const MediaUploadSchema = z.object({
  file: z.any(),
  alt: LocalizedStringSchema.optional(),
  folder: z.string().default("default"),
});

export type TourInput = z.infer<typeof TourSchema>;
export type ArticleInput = z.infer<typeof ArticleSchema>;
export type PageInput = z.infer<typeof PageSchema>;
export type TemplateInput = z.infer<typeof TemplateSchema>;
export type BookingInput = z.infer<typeof BookingSchema>;
export type ReviewInput = z.infer<typeof ReviewSchema>;
export type SeoInput = z.infer<typeof SeoSchema>;
export type SiteSettingsInput = z.infer<typeof SiteSettingsSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;
