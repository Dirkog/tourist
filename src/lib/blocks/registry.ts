import { BlockType } from "@/types";

export interface BlockDefinition {
  type: BlockType;
  label: string;
  description: string;
  icon: string;
  category: "basic" | "media" | "content" | "interactive" | "commerce";
  defaultData: Record<string, unknown>;
  allowedTemplates?: string[];
}

export const BLOCK_REGISTRY: BlockDefinition[] = [
  {
    type: "text",
    label: "Текст",
    description: "Простой текстовый блок",
    icon: "Type",
    category: "basic",
    defaultData: { text: { ru: "", en: "", zh: "", de: "" }, align: "left" },
  },
  {
    type: "heading",
    label: "Заголовок",
    description: "Заголовок H1-H4",
    icon: "Heading",
    category: "basic",
    defaultData: { text: { ru: "", en: "", zh: "", de: "" }, level: 2, align: "left" },
  },
  {
    type: "paragraph",
    label: "Параграф",
    description: "Форматированный параграф",
    icon: "AlignLeft",
    category: "basic",
    defaultData: { text: { ru: "", en: "", zh: "", de: "" }, align: "left", dropCap: false },
  },
  {
    type: "image",
    label: "Изображение",
    description: "Одиночное изображение с подписью",
    icon: "Image",
    category: "media",
    defaultData: { src: "", alt: { ru: "", en: "", zh: "", de: "" }, caption: { ru: "", en: "", zh: "", de: "" }, fullWidth: false },
  },
  {
    type: "gallery",
    label: "Галерея",
    description: "Сетка изображений",
    icon: "Images",
    category: "media",
    defaultData: { images: [], columns: 3, gap: "medium", lightbox: true },
  },
  {
    type: "slider",
    label: "Слайдер",
    description: "Карусель изображений",
    icon: "SlidersHorizontal",
    category: "media",
    defaultData: { images: [], autoplay: true, interval: 5000, showDots: true, showArrows: true },
  },
  {
    type: "video",
    label: "Видео",
    description: "Встроенное видео",
    icon: "Video",
    category: "media",
    defaultData: { src: "", provider: "youtube", autoplay: false, muted: true, loop: false },
  },
  {
    type: "quote",
    label: "Цитата",
    description: "Цитата с оформлением",
    icon: "Quote",
    category: "content",
    defaultData: { text: { ru: "", en: "", zh: "", de: "" }, author: "", style: "default" },
  },
  {
    type: "divider",
    label: "Разделитель",
    description: "Декоративный разделитель",
    icon: "Minus",
    category: "basic",
    defaultData: { style: "line", animated: false },
  },
  {
    type: "button",
    label: "Кнопка",
    description: "CTA-кнопка",
    icon: "MousePointerClick",
    category: "interactive",
    defaultData: { text: { ru: "", en: "", zh: "", de: "" }, url: "", variant: "primary", size: "md" },
  },
  {
    type: "cta",
    label: "Призыв к действию",
    description: "Блок CTA с фоном",
    icon: "Megaphone",
    category: "interactive",
    defaultData: { title: { ru: "", en: "", zh: "", de: "" }, subtitle: { ru: "", en: "", zh: "", de: "" }, buttonText: { ru: "", en: "", zh: "", de: "" }, buttonUrl: "", background: "gradient" },
  },
  {
    type: "form",
    label: "Форма",
    description: "Контактная форма",
    icon: "FormInput",
    category: "interactive",
    defaultData: { fields: [], submitText: { ru: "Отправить", en: "Submit", zh: "提交", de: "Senden" }, successMessage: { ru: "", en: "", zh: "", de: "" } },
  },
  {
    type: "map",
    label: "Карта",
    description: "Встроенная карта",
    icon: "MapPin",
    category: "interactive",
    defaultData: { provider: "yandex", lat: 55.7558, lng: 37.6173, zoom: 12, markerText: "" },
  },
  {
    type: "tours",
    label: "Карточки туров",
    description: "Автоподбор или ручной выбор туров",
    icon: "Plane",
    category: "commerce",
    defaultData: { selection: "auto", tourIds: [], count: 3, template: "vertical-card", columns: 3 },
  },
  {
    type: "articles",
    label: "Карточки статей",
    description: "Последние или выбранные статьи",
    icon: "Newspaper",
    category: "content",
    defaultData: { selection: "auto", articleIds: [], count: 3, template: "magazine-spread", columns: 3 },
  },
  {
    type: "testimonials",
    label: "Отзывы",
    description: "Карусель отзывов клиентов",
    icon: "MessageCircle",
    category: "content",
    defaultData: { testimonials: [], autoplay: true, showRating: true },
  },
  {
    type: "stats",
    label: "Статистика",
    description: "Цифры и факты с анимацией",
    icon: "BarChart3",
    category: "content",
    defaultData: { stats: [], animated: true },
  },
  {
    type: "features",
    label: "Преимущества",
    description: "Сетка преимуществ с иконками",
    icon: "Sparkles",
    category: "content",
    defaultData: { features: [], columns: 3, iconStyle: "outline" },
  },
  {
    type: "team",
    label: "Команда",
    description: "Карточки команды",
    icon: "Users",
    category: "content",
    defaultData: { members: [], columns: 4 },
  },
  {
    type: "pricing",
    label: "Цены",
    description: "Таблица цен или карточки",
    icon: "Tag",
    category: "commerce",
    defaultData: { plans: [], highlightMiddle: true },
  },
  {
    type: "faq",
    label: "FAQ",
    description: "Аккордеон с вопросами",
    icon: "HelpCircle",
    category: "interactive",
    defaultData: { items: [], allowMultiple: false },
  },
  {
    type: "contact",
    label: "Контакты",
    description: "Блок контактной информации",
    icon: "Phone",
    category: "interactive",
    defaultData: { showForm: true, showMap: true, showSocials: true },
  },
  {
    type: "newsletter",
    label: "Подписка",
    description: "Форма подписки на рассылку",
    icon: "Mail",
    category: "interactive",
    defaultData: { title: { ru: "", en: "", zh: "", de: "" }, subtitle: { ru: "", en: "", zh: "", de: "" }, placeholder: { ru: "Email", en: "Email", zh: "电子邮件", de: "Email" } },
  },
  {
    type: "countdown",
    label: "Таймер",
    description: "Обратный отсчёт",
    icon: "Timer",
    category: "interactive",
    defaultData: { targetDate: "", title: { ru: "", en: "", zh: "", de: "" }, showLabels: true },
  },
  {
    type: "comparison",
    label: "Сравнение",
    description: "Таблица сравнения",
    icon: "GitCompare",
    category: "content",
    defaultData: { items: [], features: [] },
  },
  {
    type: "timeline",
    label: "Таймлайн",
    description: "Хронологическая лента",
    icon: "Clock",
    category: "content",
    defaultData: { events: [], orientation: "vertical" },
  },
  {
    type: "custom",
    label: "HTML/React",
    description: "Произвольный код",
    icon: "Code",
    category: "basic",
    defaultData: { code: "", language: "html" },
  },
];

export function getBlockDefinition(type: BlockType): BlockDefinition | undefined {
  return BLOCK_REGISTRY.find((b) => b.type === type);
}

export function getBlocksByCategory(category: BlockDefinition["category"]): BlockDefinition[] {
  return BLOCK_REGISTRY.filter((b) => b.category === category);
}
