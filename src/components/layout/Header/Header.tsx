"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";

const navItems = [
  { href: "/", label: "Главная" },
  { href: "/tours", label: "Туры" },
  { href: "/blog", label: "Статьи" },
  { href: "/about", label: "Обо мне" },
  { href: "/contacts", label: "Контакты" },
];

const languages = [
  { code: "ru", label: "RU", flag: "🇷🇺" },
  { code: "en", label: "EN", flag: "🇬🇧" },
  { code: "zh", label: "ZH", flag: "🇨🇳" },
  { code: "de", label: "DE", flag: "🇩🇪" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "glass shadow-lg py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="section-padding max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className={cn(
            "w-10 h-10 rounded-full flex items-center justify-center font-playfair font-bold text-lg transition-colors",
            scrolled ? "bg-ocean-500 text-white" : "bg-white/20 text-white backdrop-blur-sm"
          )}>
            ОМ
          </div>
          <div className={cn(
            "hidden sm:block transition-colors",
            scrolled ? "text-ocean-500" : "text-white"
          )}>
            <div className="font-playfair font-bold text-lg leading-tight">Ольга Монаенкова</div>
            <div className="text-xs opacity-80 tracking-wider">ГОРОДА И РЕКИ</div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-sunset-500 relative group",
                scrolled ? "text-ocean-500" : "text-white"
              )}
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-sunset-500 transition-all group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center transition-colors",
              scrolled
                ? "text-ocean-500 hover:bg-ocean-50"
                : "text-white hover:bg-white/10"
            )}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>

          {/* Language */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className={cn(
                "hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium transition-colors",
                scrolled
                  ? "text-ocean-500 hover:bg-ocean-50"
                  : "text-white hover:bg-white/10"
              )}
            >
              <span>🇷🇺</span>
              <span>RU</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {langOpen && (
              <div className="absolute right-0 top-full mt-2 w-40 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden animate-fade-in-down">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    className="w-full flex items-center gap-3 px-4 py-3 text-sm text-ocean-500 hover:bg-ocean-50 transition-colors"
                    onClick={() => setLangOpen(false)}
                  >
                    <span>{lang.flag}</span>
                    <span>{lang.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={cn(
              "lg:hidden w-10 h-10 rounded-full flex items-center justify-center transition-colors",
              scrolled
                ? "text-ocean-500 hover:bg-ocean-50"
                : "text-white hover:bg-white/10"
            )}
          >
            <div className="w-5 h-4 relative flex flex-col justify-between">
              <span className={cn("block h-0.5 rounded-full transition-all", scrolled ? "bg-ocean-500" : "bg-white", mobileOpen && "rotate-45 translate-y-[7px]")} />
              <span className={cn("block h-0.5 rounded-full transition-all", scrolled ? "bg-ocean-500" : "bg-white", mobileOpen && "opacity-0")} />
              <span className={cn("block h-0.5 rounded-full transition-all", scrolled ? "bg-ocean-500" : "bg-white", mobileOpen && "-rotate-45 -translate-y-[7px]")} />
            </div>
          </button>
        </div>
      </div>

      {/* Search Panel */}
      {searchOpen && (
        <div className="absolute top-full left-0 right-0 glass border-t border-white/20 p-6 animate-fade-in-down">
          <div className="max-w-3xl mx-auto">
            <input
              type="text"
              placeholder="Поиск по турам и статьям..."
              className="w-full px-6 py-4 rounded-full bg-white/80 border border-gray-200 focus:border-ocean-400 focus:ring-2 focus:ring-ocean-200 outline-none transition-all text-ocean-500 placeholder:text-gray-400"
              autoFocus
            />
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 glass-dark border-t border-white/10 p-6 animate-fade-in-down">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-white text-lg font-medium py-2 border-b border-white/10 hover:text-sunset-500 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
