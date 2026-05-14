import type { Metadata } from "next";
import { Playfair_Display, Inter, Cormorant_Garamond } from "next/font/google";
import "@/styles/globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Города и Реки — Ольга Монаенкова",
    template: "%s | Города и Реки",
  },
  description: "Персональный сайт турагента Ольги Монаенковой. Индивидуальные туры в тёплые страны.",
  keywords: ["туры", "путешествия", "тёплые страны", "турagent", "Ольга Монаенкова"],
  authors: [{ name: "Ольга Монаенкова" }],
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "Города и Реки",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={`${playfair.variable} ${inter.variable} ${cormorant.variable}`}>
      <body className="font-inter antialiased bg-warmwhite text-softblack">
        {children}
      </body>
    </html>
  );
}
