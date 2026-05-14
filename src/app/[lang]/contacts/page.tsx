import { Metadata } from "next";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import { generateSeoMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = generateSeoMetadata({
  title: "Контакты",
  description: "Свяжитесь с Ольгой Монаенковой для подбора идеального тура",
});

export default function ContactsPage() {
  return (
    <>
      <Header />
      <main className="pt-24 min-h-screen">
        {/* Hero */}
        <section className="relative py-20 bg-ocean-500">
          <div className="absolute inset-0 bg-[url('/images/placeholders/hero/luxury-pool-1920.webp')] bg-cover bg-center opacity-20" />
          <div className="section-padding max-w-7xl mx-auto text-center relative z-10">
            <h1 className="font-playfair text-5xl md:text-6xl text-white font-bold mb-4">
              Свяжитесь со мной
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Готова помочь с выбором идеального путешествия
            </p>
          </div>
        </section>

        <section className="section-padding max-w-7xl mx-auto py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="font-playfair text-3xl text-ocean-500 font-bold mb-8">
                Контактная информация
              </h2>
              <div className="space-y-6">
                <ContactItem label="Телефон" value="—" href="#" icon="📞" />
                <ContactItem label="Email" value="—" href="#" icon="✉️" />
                <ContactItem label="WhatsApp" value="Написать" href="#" icon="💬" />
                <ContactItem label="Telegram" value="Написать" href="#" icon="✈️" />
                <ContactItem label="VK" value="Перейти" href="#" icon="В" />
              </div>

              <div className="mt-12 p-6 bg-ocean-50 rounded-2xl">
                <h3 className="font-playfair text-xl text-ocean-500 font-semibold mb-3">
                  Режим работы
                </h3>
                <p className="text-gray-600">
                  Ольга сама укажет режим работы через настройки сайта
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
              <h2 className="font-playfair text-2xl text-ocean-500 font-bold mb-6">
                Оставить заявку
              </h2>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Имя <span className="text-coral-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-ocean-400 focus:ring-2 focus:ring-ocean-200 outline-none transition-all"
                    placeholder="Ваше имя"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Телефон <span className="text-coral-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-ocean-400 focus:ring-2 focus:ring-ocean-200 outline-none transition-all"
                    placeholder="+7 (___) ___-__-__"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-ocean-400 focus:ring-2 focus:ring-ocean-200 outline-none transition-all"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Предпочтительный способ связи
                  </label>
                  <div className="flex gap-4">
                    {["WhatsApp", "Telegram", "Звонок"].map((method) => (
                      <label key={method} className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="contact" className="text-ocean-500" />
                        <span className="text-sm text-gray-600">{method}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Страна, которую хотите посетить
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-ocean-400 focus:ring-2 focus:ring-ocean-200 outline-none transition-all"
                    placeholder="Например, Мальдивы"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Комментарий
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-ocean-400 focus:ring-2 focus:ring-ocean-200 outline-none transition-all resize-none"
                    placeholder="Расскажите о ваших пожеланиях..."
                  />
                </div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" required className="mt-1" />
                  <span className="text-sm text-gray-500">
                    Согласен на обработку персональных данных
                  </span>
                </label>
                <button type="submit" className="w-full btn-primary py-4">
                  Хочу в тур
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function ContactItem({ label, value, href, icon }: { label: string; value: string; href: string; icon: string }) {
  return (
    <a
      href={href}
      className="flex items-center gap-4 p-4 rounded-xl hover:bg-ocean-50 transition-colors group"
    >
      <span className="text-2xl">{icon}</span>
      <div>
        <div className="text-sm text-gray-500">{label}</div>
        <div className="font-medium text-ocean-500 group-hover:text-sunset-500 transition-colors">
          {value}
        </div>
      </div>
    </a>
  );
}
