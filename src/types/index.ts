export type Locale = "ru" | "en" | "zh" | "de";

export interface LocalizedString {
  ru: string;
  en: string;
  zh: string;
  de: string;
}

export interface LocalizedArray {
  ru: string[];
  en: string[];
  zh: string[];
  de: string[];
}

export type Role = "ADMIN" | "EDITOR";
export type TourType = "BEACH" | "EXCURSION" | "ACTIVE" | "CRUISE" | "WEDDING" | "FAMILY" | "ROMANTIC" | "VIP";
export type GroupType = "GROUP" | "INDIVIDUAL" | "BOTH";
export type Category = "NEWS" | "STORIES" | "TIPS" | "GUIDES" | "LIFEHACKS";
export type TemplateType = "PAGE" | "ARTICLE" | "TOUR_CARD" | "HERO";
export type Status = "DRAFT" | "PUBLISHED" | "SCHEDULED" | "ARCHIVED";
export type BookingStatus = "NEW" | "IN_PROGRESS" | "COMPLETED" | "ARCHIVED";

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Tour {
  id: string;
  slug: string;
  title: LocalizedString;
  description: LocalizedString;
  country: string;
  city?: string;
  type: TourType[];
  startDate?: Date;
  endDate?: Date;
  duration: number;
  price: number;
  oldPrice?: number;
  currency: string;
  included: LocalizedArray;
  excluded: LocalizedArray;
  program: TourDay[];
  whatToTake: LocalizedArray;
  difficulty: number;
  groupType: GroupType;
  maxPeople?: number;
  images: string[];
  video?: string;
  rating: number;
  reviewsCount: number;
  isHot: boolean;
  isNew: boolean;
  isPremium: boolean;
  isBestSeller: boolean;
  templateId?: string;
  status: Status;
  views: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface TourDay {
  day: number;
  title: LocalizedString;
  description: LocalizedString;
  images?: string[];
}

export interface Article {
  id: string;
  slug: string;
  title: LocalizedString;
  subtitle?: LocalizedString;
  excerpt: LocalizedString;
  content: ArticleContent;
  coverImage?: string;
  category: Category;
  tags: string[];
  templateId?: string;
  authorId: string;
  author?: User;
  status: Status;
  publishedAt?: Date;
  views: number;
  readTime: number;
  allowComments: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ArticleContent {
  type: string;
  content?: ArticleContent[];
  attrs?: Record<string, unknown>;
  text?: string;
  marks?: { type: string; attrs?: Record<string, unknown> }[];
}

export interface Page {
  id: string;
  slug: string;
  title: LocalizedString;
  content: PageBlock[];
  templateId?: string;
  isSystem: boolean;
  status: Status;
  createdAt: Date;
  updatedAt: Date;
}

export interface PageBlock {
  id: string;
  type: BlockType;
  data: Record<string, unknown>;
  styles?: Record<string, unknown>;
  order: number;
}

export type BlockType =
  | "text"
  | "heading"
  | "paragraph"
  | "image"
  | "gallery"
  | "slider"
  | "video"
  | "quote"
  | "divider"
  | "button"
  | "cta"
  | "form"
  | "map"
  | "tours"
  | "articles"
  | "testimonials"
  | "stats"
  | "features"
  | "team"
  | "pricing"
  | "faq"
  | "contact"
  | "newsletter"
  | "countdown"
  | "comparison"
  | "timeline"
  | "custom";

export interface Template {
  id: string;
  name: string;
  type: TemplateType;
  description?: string;
  thumbnail?: string;
  config: TemplateConfig;
  styles: TemplateStyles;
  isDefault: boolean;
  isCustom: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface TemplateConfig {
  layout?: string;
  columns?: number;
  gap?: string;
  padding?: string;
  margin?: string;
  borderRadius?: string;
  shadow?: string;
  [key: string]: unknown;
}

export interface TemplateStyles {
  colors?: {
    primary?: string;
    secondary?: string;
    accent?: string;
    background?: string;
    text?: string;
    success?: string;
  };
  fonts?: {
    heading?: string;
    body?: string;
    accent?: string;
  };
  animations?: {
    entrance?: string;
    hover?: string;
    duration?: string;
    easing?: string;
  };
  [key: string]: unknown;
}

export interface Seo {
  id: string;
  metaTitle: LocalizedString;
  metaDescription: LocalizedString;
  keywords: LocalizedArray;
  ogImage?: string;
}

export interface Booking {
  id: string;
  name: string;
  phone: string;
  email?: string;
  contactMethod: string;
  country?: string;
  dates?: string;
  people?: number;
  budget?: string;
  comment?: string;
  tourId?: string;
  tour?: Tour;
  status: BookingStatus;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Review {
  id: string;
  name: string;
  text: string;
  rating: number;
  photo?: string;
  tourId?: string;
  isApproved: boolean;
  createdAt: Date;
}

export interface SiteSettings {
  id: string;
  siteName: LocalizedString;
  description: LocalizedString;
  logo?: string;
  favicon?: string;
  defaultTemplateId?: string;
  contacts: SiteContacts;
  seo: SiteSeo;
  languages: Locale[];
  defaultLanguage: Locale;
  notifications: SiteNotifications;
  analytics: SiteAnalytics;
}

export interface SiteContacts {
  phone?: string;
  email?: string;
  whatsapp?: string;
  telegram?: string;
  vk?: string;
  address?: string;
  workingHours?: LocalizedString;
}

export interface SiteSeo {
  globalTitle?: string;
  globalDescription?: string;
  robotsTxt?: string;
  gaId?: string;
  ymId?: string;
}

export interface SiteNotifications {
  email?: string;
  telegramBot?: string;
  telegramChatId?: string;
}

export interface SiteAnalytics {
  ga4?: string;
  yandex?: string;
  baidu?: string;
}

export interface MediaFile {
  id: string;
  url: string;
  thumbnail?: string;
  alt: LocalizedString;
  type: string;
  folder: string;
  size?: number;
  width?: number;
  height?: number;
  createdAt: Date;
}

export interface TemplateVersion {
  id: string;
  templateId: string;
  config: TemplateConfig;
  styles: TemplateStyles;
  createdAt: Date;
  createdBy?: string;
}

export interface AIMessage {
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
}

export interface ABTest {
  id: string;
  name: string;
  variantA: string;
  variantB: string;
  trafficSplit: number;
  startDate: Date;
  endDate?: Date;
  status: "running" | "paused" | "completed";
}
