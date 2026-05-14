import { Metadata } from "next";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import HeroSection from "@/components/home/HeroSection/HeroSection";

export const metadata: Metadata = {
  title: "Главная",
  description: "Откройте мир с Ольгой Монаенковой. Индивидуальные туры в тёплые страны.",
};

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        
        {/* Популярные направления — пустая секция для Ольги */}
        <section id="destinations" className="section-padding py-20 lg:py-32">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl text-ocean-500 mb-4">
                Популярные направления
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Здесь появятся направления, которые Ольга добавит через админ-панель
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="aspect-[4/5] rounded-2xl bg-gray-100 animate-pulse" />
              ))}
            </div>
          </div>
        </section>

        {/* Горящие туры — пустая секция */}
        <section id="hot-tours" className="section-padding py-20 lg:py-32 bg-ocean-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl text-ocean-500 mb-4">
                Горящие туры
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Специальные предложения с ограниченным сроком действия
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-96 rounded-2xl bg-white shadow-sm animate-pulse" />
              ))}
            </div>
          </div>
        </section>

        {/* Обо мне — кратко */}
        <section id="about-preview" className="section-padding py-20 lg:py-32">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="aspect-square max-w-md mx-auto lg:mx-0 rounded-full bg-gray-200 animate-pulse" />
              <div>
                <h2 className="font-playfair text-4xl md:text-5xl text-ocean-500 mb-6">
                  Ольга Монаенкова
                </h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Ваш персональный турагент с многолетним опытом. Специализация — индивидуальные 
                  туры в тёплые страны, подбор уникальных маршрутов и полное сопровождение на всех этапах путешествия.
                </p>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Доверьте организацию отдыха профессионалу и откройте для себя мир без границ.
                </p>
                <a href="/about" className="btn-primary">
                  Подробнее обо мне
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Последние статьи — пустая секция */}
        <section id="articles" className="section-padding py-20 lg:py-32 bg-warmwhite">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl text-ocean-500 mb-4">
                Блог
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Истории, советы и вдохновение для путешествий
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-80 rounded-2xl bg-gray-100 animate-pulse" />
              ))}
            </div>
          </div>
        </section>

        {/* Отзывы — пустая секция */}
        <section id="testimonials" className="section-padding py-20 lg:py-32 bg-gradient-to-br from-ocean-50 to-sunset-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl text-ocean-500 mb-4">
                Отзывы клиентов
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Что говорят путешественники о работе с Ольгой
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-64 rounded-2xl bg-white/60 backdrop-blur-sm animate-pulse" />
              ))}
            </div>
          </div>
        </section>

        {/* Быстрый контакт */}
        <section id="quick-contact" className="section-padding py-20 lg:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-playfair text-4xl md:text-5xl text-ocean-500 mb-6">
              Готовы к путешествию?
            </h2>
            <p className="text-lg text-gray-600 mb-10">
              Оставьте заявку, и я подберу для вас идеальный тур
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contacts" className="btn-primary">
                Оставить заявку
              </a>
              <a href="/tours" className="btn-secondary">
                Смотреть туры
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
