"use client";

import Link from "next/link";

const footerNav = [
  { href: "/", label: "Главная" },
  { href: "/tours", label: "Туры" },
  { href: "/blog", label: "Статьи" },
  { href: "/about", label: "Обо мне" },
  { href: "/contacts", label: "Контакты" },
];

const socials = [
  { name: "WhatsApp", href: "#", icon: "W" },
  { name: "Telegram", href: "#", icon: "T" },
  { name: "VK", href: "#", icon: "V" },
  { name: "Instagram", href: "#", icon: "I" },
];

export default function Footer() {
  return (
    <footer className="bg-ocean-500 text-white">
      <div className="section-padding max-w-7xl mx-auto py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center font-playfair font-bold text-xl">
                ОМ
              </div>
              <div>
                <div className="font-playfair font-bold text-lg">Ольга Монаенкова</div>
                <div className="text-xs text-white/60 tracking-wider">ГОРОДА И РЕКИ</div>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              Индивидуальные туры в тёплые страны. Профессиональный подход, 
              уникальные маршруты и полное сопровождение.
            </p>
            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-sm font-bold hover:bg-sunset-500 transition-colors"
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-playfair font-semibold text-lg mb-6">Навигация</h3>
            <ul className="space-y-3">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/70 hover:text-sunset-500 transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="font-playfair font-semibold text-lg mb-6">Контакты</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <span className="text-sunset-500">Тел:</span>
                <span>—</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-sunset-500">Email:</span>
                <span>—</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-sunset-500">WhatsApp:</span>
                <span>—</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-sunset-500">Telegram:</span>
                <span>—</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-playfair font-semibold text-lg mb-6">Подписка</h3>
            <p className="text-white/70 text-sm mb-4">
              Получайте лучшие предложения и вдохновение для путешествий
            </p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Ваш email"
                className="px-4 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-sunset-500 transition-colors text-sm"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-full bg-sunset-500 text-white font-medium text-sm hover:bg-sunset-600 transition-colors"
              >
                Подписаться
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10">
        <div className="section-padding max-w-7xl mx-auto py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/50">
          <p>© 2026 Ольга Монаенкова. Все права защищены.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Политика конфиденциальности
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Условия использования
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
