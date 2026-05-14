import { TemplateType, TemplateConfig, TemplateStyles } from "@/types";

export interface TemplateDefinition {
  id: string;
  name: string;
  type: TemplateType;
  description: string;
  thumbnail: string;
  config: TemplateConfig;
  styles: TemplateStyles;
  isDefault?: boolean;
}

export const PAGE_TEMPLATES: TemplateDefinition[] = [
  {
    id: "ocean-wave",
    name: "Океанская волна",
    type: "PAGE",
    description: "Плавные волнообразные секции, голубые градиенты, фото в круглых рамках",
    thumbnail: "/images/templates/page-templates/ocean-wave-preview.png",
    config: { layout: "wave", columns: 1, gap: "2rem", padding: "4rem", borderRadius: "50%", shadow: "soft" },
    styles: {
      colors: { primary: "#0B3D4C", secondary: "#4daec6", accent: "#E76F51", background: "#e6f2f5", text: "#2A2A2A", success: "#2A9D8F" },
      fonts: { heading: "var(--font-playfair)", body: "var(--font-inter)", accent: "var(--font-cormorant)" },
      animations: { entrance: "fadeInUp", hover: "scale", duration: "0.6s", easing: "cubic-bezier(0.4, 0, 0.2, 1)" },
    },
  },
  {
    id: "golden-sunset",
    name: "Золотой закат",
    type: "PAGE",
    description: "Тёплые оранжево-золотые тона, диагональные линии, эффект свечения",
    thumbnail: "/images/templates/page-templates/golden-sunset-preview.png",
    config: { layout: "diagonal", columns: 2, gap: "3rem", padding: "5rem", borderRadius: "1rem", shadow: "glow" },
    styles: {
      colors: { primary: "#F4A261", secondary: "#E76F51", accent: "#0B3D4C", background: "#fdf5ed", text: "#2A2A2A", success: "#2A9D8F" },
      fonts: { heading: "var(--font-playfair)", body: "var(--font-inter)", accent: "var(--font-cormorant)" },
      animations: { entrance: "fadeIn", hover: "glow", duration: "0.8s", easing: "ease-out" },
    },
  },
  {
    id: "minimalist",
    name: "Минималист",
    type: "PAGE",
    description: "Чистый белый фон, тонкие линии, много воздуха, чёрно-белые фото с акцентами",
    thumbnail: "/images/templates/page-templates/minimalist-preview.png",
    config: { layout: "grid", columns: 3, gap: "4rem", padding: "6rem", borderRadius: "0px", shadow: "none" },
    styles: {
      colors: { primary: "#2A2A2A", secondary: "#888888", accent: "#0B3D4C", background: "#FFFFFF", text: "#2A2A2A", success: "#2A9D8F" },
      fonts: { heading: "var(--font-inter)", body: "var(--font-inter)", accent: "var(--font-cormorant)" },
      animations: { entrance: "fadeIn", hover: "opacity", duration: "0.4s", easing: "ease-in-out" },
    },
  },
  {
    id: "tropic-paradise",
    name: "Тропический рай",
    type: "PAGE",
    description: "Насыщенные зелёные и бирюзовые, листья-паттерны, яркие фото",
    thumbnail: "/images/templates/page-templates/tropic-paradise-preview.png",
    config: { layout: "masonry", columns: 2, gap: "2rem", padding: "4rem", borderRadius: "1.5rem", shadow: "tropical" },
    styles: {
      colors: { primary: "#2A9D8F", secondary: "#0B3D4C", accent: "#F4A261", background: "#e8f6f4", text: "#2A2A2A", success: "#2A9D8F" },
      fonts: { heading: "var(--font-playfair)", body: "var(--font-inter)", accent: "var(--font-cormorant)" },
      animations: { entrance: "slideInUp", hover: "lift", duration: "0.5s", easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" },
    },
  },
  {
    id: "night-adventure",
    name: "Ночное приключение",
    type: "PAGE",
    description: "Тёмный фон, неоновые акценты, звёздное небо, загадочность",
    thumbnail: "/images/templates/page-templates/night-adventure-preview.png",
    config: { layout: "fullscreen", columns: 1, gap: "2rem", padding: "4rem", borderRadius: "0.75rem", shadow: "neon" },
    styles: {
      colors: { primary: "#1a1a2e", secondary: "#16213e", accent: "#e94560", background: "#0f0f23", text: "#e0e0e0", success: "#2A9D8F" },
      fonts: { heading: "var(--font-playfair)", body: "var(--font-inter)", accent: "var(--font-cormorant)" },
      animations: { entrance: "fadeIn", hover: "neon", duration: "0.7s", easing: "ease-out" },
    },
  },
  {
    id: "classic-lux",
    name: "Классический люкс",
    type: "PAGE",
    description: "Чёрно-золотая гамма, мраморные текстуры, serif-шрифты",
    thumbnail: "/images/templates/page-templates/classic-lux-preview.png",
    config: { layout: "centered", columns: 2, gap: "3rem", padding: "5rem", borderRadius: "0px", shadow: "luxury" },
    styles: {
      colors: { primary: "#1a1a1a", secondary: "#c9a96e", accent: "#8b7355", background: "#f5f0e8", text: "#1a1a1a", success: "#2A9D8F" },
      fonts: { heading: "var(--font-playfair)", body: "var(--font-cormorant)", accent: "var(--font-playfair)" },
      animations: { entrance: "fadeInUp", hover: "gold-shine", duration: "0.8s", easing: "cubic-bezier(0.4, 0, 0.2, 1)" },
    },
  },
];

export const ARTICLE_TEMPLATES: TemplateDefinition[] = [
  {
    id: "magazine-spread",
    name: "Журнальный разворот",
    type: "ARTICLE",
    description: "Фото на всю ширину, текст в колонках, pull-quotes",
    thumbnail: "/images/templates/article-templates/magazine-spread-preview.png",
    config: { layout: "magazine", columns: 2, gap: "3rem", padding: "4rem" },
    styles: { colors: { primary: "#0B3D4C", secondary: "#F4A261", background: "#FAF8F5", text: "#2A2A2A" }, fonts: { heading: "var(--font-playfair)", body: "var(--font-inter)" } },
  },
  {
    id: "photo-story",
    name: "Фото-история",
    type: "ARTICLE",
    description: "Галерея в стиле Instagram, минимум текста, максимум визуала",
    thumbnail: "/images/templates/article-templates/photo-story-preview.png",
    config: { layout: "gallery", columns: 3, gap: "1rem", padding: "2rem" },
    styles: { colors: { primary: "#2A2A2A", secondary: "#888888", background: "#FFFFFF", text: "#2A2A2A" }, fonts: { heading: "var(--font-inter)", body: "var(--font-inter)" } },
  },
  {
    id: "travel-diary",
    name: "Путевой дневник",
    type: "ARTICLE",
    description: "Хронологическая лента, даты, карта маршрута",
    thumbnail: "/images/templates/article-templates/travel-diary-preview.png",
    config: { layout: "timeline", columns: 1, gap: "2rem", padding: "4rem" },
    styles: { colors: { primary: "#0B3D4C", secondary: "#2A9D8F", background: "#e6f2f5", text: "#2A2A2A" }, fonts: { heading: "var(--font-playfair)", body: "var(--font-inter)" } },
  },
  {
    id: "expert-guide",
    name: "Экспертный гид",
    type: "ARTICLE",
    description: "Структурированные блоки, чеклисты, иконки, советы",
    thumbnail: "/images/templates/article-templates/expert-guide-preview.png",
    config: { layout: "structured", columns: 1, gap: "2rem", padding: "4rem" },
    styles: { colors: { primary: "#0B3D4C", secondary: "#F4A261", background: "#FAF8F5", text: "#2A2A2A" }, fonts: { heading: "var(--font-playfair)", body: "var(--font-inter)" } },
  },
  {
    id: "video-blog",
    name: "Видео-блог",
    type: "ARTICLE",
    description: "Видео как центральный элемент, текст — вторичный",
    thumbnail: "/images/templates/article-templates/video-blog-preview.png",
    config: { layout: "video-first", columns: 1, gap: "2rem", padding: "3rem" },
    styles: { colors: { primary: "#1a1a1a", secondary: "#E76F51", background: "#0f0f0f", text: "#e0e0e0" }, fonts: { heading: "var(--font-inter)", body: "var(--font-inter)" } },
  },
];

export const TOUR_CARD_TEMPLATES: TemplateDefinition[] = [
  {
    id: "horizontal-card",
    name: "Горизонтальная карточка",
    type: "TOUR_CARD",
    description: "Фото слева, информация справа",
    thumbnail: "/images/templates/tour-card-templates/horizontal-card-preview.png",
    config: { layout: "horizontal", columns: 1, gap: "1rem", padding: "1.5rem", borderRadius: "1rem" },
    styles: { colors: { primary: "#0B3D4C", secondary: "#F4A261", background: "#FFFFFF", text: "#2A2A2A" }, fonts: { heading: "var(--font-playfair)", body: "var(--font-inter)" } },
  },
  {
    id: "vertical-card",
    name: "Вертикальная карточка",
    type: "TOUR_CARD",
    description: "Фото сверху, информация снизу, hover-эффект",
    thumbnail: "/images/templates/tour-card-templates/vertical-card-preview.png",
    config: { layout: "vertical", columns: 1, gap: "0.5rem", padding: "0px", borderRadius: "1rem" },
    styles: { colors: { primary: "#0B3D4C", secondary: "#F4A261", background: "#FFFFFF", text: "#2A2A2A" }, fonts: { heading: "var(--font-playfair)", body: "var(--font-inter)" } },
  },
  {
    id: "panoramic-card",
    name: "Панорамная карточка",
    type: "TOUR_CARD",
    description: "Широкая, фото на всю ширину, overlay с текстом",
    thumbnail: "/images/templates/tour-card-templates/panoramic-card-preview.png",
    config: { layout: "panoramic", columns: 1, gap: "0px", padding: "0px", borderRadius: "0.75rem" },
    styles: { colors: { primary: "#FFFFFF", secondary: "#F4A261", background: "transparent", text: "#FFFFFF" }, fonts: { heading: "var(--font-playfair)", body: "var(--font-inter)" } },
  },
  {
    id: "mini-card",
    name: "Мини-карточка",
    type: "TOUR_CARD",
    description: "Компактная, для сетки, быстрый просмотр",
    thumbnail: "/images/templates/tour-card-templates/mini-card-preview.png",
    config: { layout: "mini", columns: 1, gap: "0.5rem", padding: "1rem", borderRadius: "0.5rem" },
    styles: { colors: { primary: "#0B3D4C", secondary: "#F4A261", background: "#FAF8F5", text: "#2A2A2A" }, fonts: { heading: "var(--font-inter)", body: "var(--font-inter)" } },
  },
  {
    id: "vip-card",
    name: "VIP-карточка",
    type: "TOUR_CARD",
    description: "Большая, с видео-фоном, премиальное оформление",
    thumbnail: "/images/templates/tour-card-templates/vip-card-preview.png",
    config: { layout: "vip", columns: 1, gap: "1rem", padding: "2rem", borderRadius: "1.5rem" },
    styles: { colors: { primary: "#1a1a1a", secondary: "#c9a96e", background: "#1a1a1a", text: "#FFFFFF" }, fonts: { heading: "var(--font-playfair)", body: "var(--font-cormorant)" } },
  },
];

export const HERO_TEMPLATES: TemplateDefinition[] = [
  {
    id: "video-hero",
    name: "Видео-hero",
    type: "HERO",
    description: "Полноэкранное видео с overlay и текстом",
    thumbnail: "/images/templates/hero-templates/video-hero-preview.png",
    config: { layout: "fullscreen", height: "100vh" },
    styles: { colors: { primary: "#FFFFFF", secondary: "#F4A261", background: "transparent", text: "#FFFFFF" }, fonts: { heading: "var(--font-playfair)", body: "var(--font-inter)" } },
  },
  {
    id: "parallax-hero",
    name: "Параллакс-hero",
    type: "HERO",
    description: "Фото с параллакс-эффектом при скролле",
    thumbnail: "/images/templates/hero-templates/parallax-hero-preview.png",
    config: { layout: "parallax", height: "80vh" },
    styles: { colors: { primary: "#FFFFFF", secondary: "#F4A261", background: "transparent", text: "#FFFFFF" }, fonts: { heading: "var(--font-playfair)", body: "var(--font-inter)" } },
  },
  {
    id: "split-hero",
    name: "Разделённый hero",
    type: "HERO",
    description: "Фото слева, текст справа (или наоборот)",
    thumbnail: "/images/templates/hero-templates/split-hero-preview.png",
    config: { layout: "split", height: "auto" },
    styles: { colors: { primary: "#0B3D4C", secondary: "#F4A261", background: "#FAF8F5", text: "#2A2A2A" }, fonts: { heading: "var(--font-playfair)", body: "var(--font-inter)" } },
  },
  {
    id: "gradient-hero",
    name: "Градиентный hero",
    type: "HERO",
    description: "Анимированный градиентный фон",
    thumbnail: "/images/templates/hero-templates/gradient-hero-preview.png",
    config: { layout: "gradient", height: "70vh" },
    styles: { colors: { primary: "#FFFFFF", secondary: "#F4A261", background: "transparent", text: "#FFFFFF" }, fonts: { heading: "var(--font-playfair)", body: "var(--font-inter)" } },
  },
  {
    id: "carousel-hero",
    name: "Карусель-hero",
    type: "HERO",
    description: "Слайдер фото на весь экран",
    thumbnail: "/images/templates/hero-templates/carousel-hero-preview.png",
    config: { layout: "carousel", height: "100vh" },
    styles: { colors: { primary: "#FFFFFF", secondary: "#F4A261", background: "transparent", text: "#FFFFFF" }, fonts: { heading: "var(--font-playfair)", body: "var(--font-inter)" } },
  },
];

export const ALL_TEMPLATES: TemplateDefinition[] = [
  ...PAGE_TEMPLATES,
  ...ARTICLE_TEMPLATES,
  ...TOUR_CARD_TEMPLATES,
  ...HERO_TEMPLATES,
];

export function getTemplatesByType(type: TemplateType): TemplateDefinition[] {
  return ALL_TEMPLATES.filter((t) => t.type === type);
}

export function getTemplateById(id: string): TemplateDefinition | undefined {
  return ALL_TEMPLATES.find((t) => t.id === id);
}
