import { Metadata } from "next";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import { generateSeoMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = generateSeoMetadata({
  title: "Блог",
  description: "Истории, советы и вдохновение для путешествий от Ольги Монаенковой",
});

const categories = ["Все", "Новости", "Истории", "Советы", "Гиды", "Лайфхаки"];

export default function BlogPage() {
  return (
    <>
      <Header />
      <main className="pt-24 min-h-screen">
        {/* Hero */}
        <section className="relative py-20 bg-warmwhite">
          <div className="section-padding max-w-7xl mx-auto text-center">
            <h1 className="font-playfair text-5xl md:text-6xl lg:text-7xl text-ocean-500 font-bold mb-4">
              Блог Ольги Монаенковой
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Истории, советы и вдохновение для путешествий
            </p>
          </div>
        </section>

        {/* Filters */}
        <section className="sticky top-16 z-30 bg-white border-b border-gray-100 shadow-sm">
          <div className="section-padding max-w-7xl mx-auto py-4">
            <div className="flex flex-wrap items-center gap-3">
              {categories.map((cat, i) => (
                <button
                  key={cat}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                    i === 0
                      ? "bg-ocean-500 text-white shadow-md"
                      : "bg-gray-100 text-gray-700 hover:bg-ocean-50 hover:text-ocean-500"
                  }`}
                >
                  {cat}
                </button>
              ))}
              <div className="ml-auto flex items-center gap-3">
                <input
                  type="text"
                  placeholder="Поиск по блогу..."
                  className="px-4 py-2 rounded-full border border-gray-200 text-sm focus:border-ocean-400 focus:ring-2 focus:ring-ocean-200 outline-none w-48 lg:w-64"
                />
                <select className="px-3 py-2 rounded-lg border border-gray-200 text-sm bg-white">
                  <option>Новые</option>
                  <option>Популярные</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="section-padding max-w-7xl mx-auto py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <article
                key={i}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-500"
              >
                <div className="aspect-[16/10] bg-gray-200 animate-pulse relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 rounded-full bg-ocean-50 text-ocean-500 text-xs font-medium">
                      Категория
                    </span>
                    <span className="text-xs text-gray-400">5 мин чтения</span>
                  </div>
                  <h3 className="font-playfair text-xl text-ocean-500 font-semibold mb-2 group-hover:text-sunset-500 transition-colors">
                    Заголовок статьи появится здесь
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                    Краткое описание статьи, которое Ольга добавит через админ-панель...
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">12 мая 2026</span>
                    <span className="text-sm text-ocean-500 font-medium group-hover:translate-x-1 transition-transform">
                      Читать →
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
