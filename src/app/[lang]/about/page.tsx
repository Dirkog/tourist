import { Metadata } from "next";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import { generateSeoMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = generateSeoMetadata({
  title: "Обо мне",
  description: "Ольга Монаенкова — ваш персональный турагент. Индивидуальный подход к каждому путешествию.",
});

const advantages = [
  { icon: "🌐", title: "Онлайн-консультации 24/7", desc: "Всегда на связи, где бы вы ни находились" },
  { icon: "🎯", title: "Индивидуальный подход", desc: "Туры создаются под ваши желания и бюджет" },
  { icon: "🤝", title: "Поддержка на всех этапах", desc: "От планирования до возвращения домой" },
  { icon: "☀️", title: "Экспертиза в тёплых направлениях", desc: "Глубокое знание жарких стран и курортов" },
  { icon: "🏨", title: "Прямые контракты с отелями", desc: "Лучшие условия и эксклюзивные предложения" },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="pt-24 min-h-screen">
        {/* Hero */}
        <section className="section-padding max-w-7xl mx-auto py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="aspect-[3/4] max-w-md mx-auto lg:mx-0 rounded-3xl bg-gray-200 animate-pulse" />
            <div>
              <span className="text-sunset-500 font-medium tracking-wider text-sm uppercase mb-4 block">
                Ваш персональный турагент
              </span>
              <h1 className="font-playfair text-5xl md:text-6xl text-ocean-500 font-bold mb-6">
                Ольга Монаенкова
              </h1>
              <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                <p>
                  Здесь появится биография Ольги. История о том, как она пришла в туризм, 
                  о своём опыте и философии работы.
                </p>
                <p>
                  Ольга сама заполнит этот раздел через админ-панель, выбрав удобный шаблон оформления.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="/contacts" className="btn-primary">
                  Связаться со мной
                </a>
                <a href="/tours" className="btn-secondary">
                  Смотреть туры
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Advantages */}
        <section className="section-padding py-20 bg-ocean-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-playfair text-4xl md:text-5xl text-ocean-500 font-bold mb-4">
                Преимущества работы со мной
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Почему путешественники выбирают индивидуальный подход
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {advantages.map((adv, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="text-4xl mb-4">{adv.icon}</div>
                  <h3 className="font-playfair text-xl text-ocean-500 font-semibold mb-2">
                    {adv.title}
                  </h3>
                  <p className="text-gray-600">{adv.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery placeholder */}
        <section className="section-padding py-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-playfair text-4xl md:text-5xl text-ocean-500 font-bold mb-4">
                Фото из путешествий
              </h2>
              <p className="text-lg text-gray-600">
                Галерея, которую Ольга наполнит своими впечатлениями
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-xl bg-gray-200 animate-pulse ${
                    i === 0 || i === 5 ? "md:col-span-2 md:row-span-2" : ""
                  }`}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
