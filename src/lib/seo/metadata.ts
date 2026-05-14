import { Metadata } from "next";
import { APP_CONFIG } from "@/config/app.config";
import { LocalizedString } from "@/types";

interface SeoParams {
  title?: string | LocalizedString;
  description?: string | LocalizedString;
  keywords?: string[];
  ogImage?: string;
  canonical?: string;
  noIndex?: boolean;
  locale?: string;
}

export function generateSeoMetadata(params: SeoParams): Metadata {
  const locale = params.locale || "ru";
  const title = typeof params.title === "object" ? params.title[locale as keyof LocalizedString] || params.title.ru : params.title;
  const description = typeof params.description === "object" ? params.description[locale as keyof LocalizedString] || params.description.ru : params.description;

  const fullTitle = title
    ? `${title} ${APP_CONFIG.seo.separator} ${APP_CONFIG.seo.siteName}`
    : APP_CONFIG.seo.siteName;

  return {
    title: fullTitle,
    description: description || APP_CONFIG.seo.siteName,
    keywords: params.keywords,
    robots: params.noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description: description || "",
      type: "website",
      locale: locale === "ru" ? "ru_RU" : locale === "en" ? "en_US" : `${locale}_${locale.toUpperCase()}`,
      siteName: APP_CONFIG.seo.siteName,
      images: params.ogImage ? [{ url: params.ogImage }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: description || "",
      images: params.ogImage ? [params.ogImage] : undefined,
    },
    alternates: {
      canonical: params.canonical,
      languages: {
        ru: "/ru",
        en: "/en",
        zh: "/zh",
        de: "/de",
      },
    },
  };
}

export function generateSchemaOrg(type: "Organization" | "Person" | "Article" | "TouristAttraction", data: Record<string, unknown>) {
  const schemas: Record<string, unknown> = {
    Organization: {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: APP_CONFIG.name,
      url: `https://${APP_CONFIG.domain}`,
      logo: `https://${APP_CONFIG.domain}/logo.png`,
      sameAs: [],
    },
    Person: {
      "@context": "https://schema.org",
      "@type": "Person",
      name: APP_CONFIG.owner,
      jobTitle: "Турагент",
      url: `https://${APP_CONFIG.domain}`,
    },
    Article: {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: data.title,
      description: data.description,
      author: { "@type": "Person", name: APP_CONFIG.owner },
      publisher: { "@type": "Organization", name: APP_CONFIG.name },
      datePublished: data.publishedAt,
      dateModified: data.updatedAt,
    },
    TouristAttraction: {
      "@context": "https://schema.org",
      "@type": "TouristAttraction",
      name: data.title,
      description: data.description,
      url: data.url,
    },
  };

  return schemas[type];
}
