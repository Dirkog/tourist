import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import HttpApi from "i18next-http-backend";

export const i18nConfig = {
  locales: ["ru", "en", "zh", "de"] as const,
  defaultLocale: "ru" as const,
  namespaces: [
    "common",
    "home",
    "tours",
    "blog",
    "about",
    "contacts",
    "admin",
    "templates",
    "errors",
    "chatbot",
    "validation",
  ] as const,
};

export type Locale = (typeof i18nConfig.locales)[number];
export type Namespace = (typeof i18nConfig.namespaces)[number];

export function createI18nInstance() {
  const instance = i18n.createInstance();
  instance
    .use(HttpApi)
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      fallbackLng: i18nConfig.defaultLocale,
      supportedLngs: i18nConfig.locales,
      ns: i18nConfig.namespaces,
      defaultNS: "common",
      backend: {
        loadPath: "/locales/{{lng}}/{{ns}}.json",
      },
      detection: {
        order: ["path", "cookie", "localStorage", "navigator"],
        caches: ["cookie"],
      },
      interpolation: {
        escapeValue: false,
      },
      react: {
        useSuspense: false,
      },
    });
  return instance;
}

export function getLocaleFromPath(pathname: string): Locale {
  const segments = pathname.split("/");
  const locale = segments[1];
  if (i18nConfig.locales.includes(locale as Locale)) {
    return locale as Locale;
  }
  return i18nConfig.defaultLocale;
}

export function localizePath(path: string, locale: Locale): string {
  if (locale === i18nConfig.defaultLocale) return path;
  return `/${locale}${path}`;
}
