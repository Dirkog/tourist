import { Metadata } from "next";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import { generateSeoMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = generateSeoMetadata({
  title: "Туры",
  description: "Каталог индивидуальных туров в тёплые страны от Ольги Монаенковой",
});

export default function ToursPage() {
  return (
    <>
      <Header />
      <main className="pt-24 min-h-screen">
        {/* Hero */}
        <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center bg-ocean-500">
          <div className="absolute inset-0 bg-[url('/images/placeholders/hero/tropic-beach-1920.webp')] bg-cover bg-center opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-ocean-500/80 to-ocean-500/40" />
          <div className="relative z-10 text-center text-white px-4">
            <h1 className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
              Найдите свой идеальный тур
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Более 100 туров в тёплые страны мира
            </p>
          </div>
        </section>

        {/* Filters */}
        <section className="sticky top-16 z-30 bg-white border-b border-gray-100 shadow-sm">
          <div className="section-padding max-w-7xl mx-auto py-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm text-gray-500">Фильтры:</span>
              <button className="px-4 py-2 rounded-full bg-gray-100 text-sm text-gray-700 hover:bg-ocean-50 hover:text-ocean-500 transition-colors">
                Страна ▼
              </button>
              <button className="px-4 py-2 rounded-full bg-gray-100 text-sm text-gray-700 hover:bg-ocean-50 hover:text-ocean-500 transition-colors">
                Тип тура ▼
              </button>
              <button className="px-4 py-2 rounded-full bg-gray-100 text-sm text-gray-700 hover:bg-ocean-50 hover:text-ocean-500 transition-colors">
                Даты 📅
              </button>
              <button className="px-4 py-2 rounded-full bg-gray-100 text-sm text-gray-700 hover:bg-ocean-50 hover:text-ocean-500 transition-colors">
                Цена ▼
              </button>
              <button className="px-4 py-2 rounded-full bg-gray-100 text-sm text-gray-700 hover:bg-ocean-50 hover:text-ocean-500 transition-colors">
                Длительность ▼
              </button>
              <div className="ml-auto flex items-center gap-3">
                <span className="text-sm text-gray-500">Сортировка:</span>
                <select className="px-3 py-2 rounded-lg border border-gray-200 text-sm bg-white">
                  <option>По популярности</option>
                  <option>По цене ↑</option>
                  <option>По цене ↓</option>
                  <option>По новизне</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Grid */}
        <section className="section-padding max-w-7xl mx-auto py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="group relative bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-500 card-3d">
                <div className="aspect-[4/3] bg-gray-200 animate-pulse" />
                <div className="p-6">
                  <div className="h-4 w-20 bg-gray-200 rounded animate-pulse mb-3" />
                  <div className="h-6 w-3/4 bg-gray-200 rounded animate-pulse mb-2" />
                  <div className="h-4 w-full bg-gray-200 rounded animate-pulse mb-4" />
                  <div className="flex items-center justify-between">
                    <div className="h-6 w-24 bg-gray-200 rounded animate-pulse" />
                    <div className="h-8 w-28 bg-gray-200 rounded-full animate-pulse" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty state placeholder */}
          <div className="text-center py-20 hidden">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-playfair text-ocean-500 mb-2">
              По вашему запросу ничего не найдено
            </h3>
            <p className="text-gray-500 mb-6">Попробуйте изменить параметры фильтров</p>
            <button className="btn-primary">Сбросить фильтры</button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
