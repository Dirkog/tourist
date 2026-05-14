import { notFound } from "next/navigation";
import { i18nConfig } from "@/lib/i18n/config";

export async function generateStaticParams() {
  return i18nConfig.locales.map((lang) => ({ lang }));
}

export default function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: string };
}) {
  if (!i18nConfig.locales.includes(params.lang as any)) {
    notFound();
  }

  return (
    <div lang={params.lang}>
      {children}
    </div>
  );
}
