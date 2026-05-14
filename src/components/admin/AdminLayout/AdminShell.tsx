"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";

const sidebarItems = [
  { href: "/admin", label: "Дашборд", icon: "📊" },
  { href: "/admin/tours", label: "Туры", icon: "✈️" },
  { href: "/admin/articles", label: "Статьи", icon: "📝" },
  { href: "/admin/pages", label: "Страницы", icon: "📄" },
  { href: "/admin/templates", label: "Шаблоны", icon: "🎨" },
  { href: "/admin/blocks", label: "Блоки", icon: "🧩" },
  { href: "/admin/media", label: "Медиа", icon: "🖼️" },
  { href: "/admin/bookings", label: "Заявки", icon: "📋" },
  { href: "/admin/reviews", label: "Отзывы", icon: "⭐" },
  { href: "/admin/analytics", label: "Аналитика", icon: "📈" },
  { href: "/admin/settings", label: "Настройки", icon: "⚙️" },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed lg:sticky top-0 left-0 h-screen bg-white border-r border-gray-200 z-40 transition-all duration-300 flex flex-col",
          collapsed ? "w-20" : "w-64",
          "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b border-gray-100">
          <div className="w-8 h-8 rounded-full bg-ocean-500 flex items-center justify-center text-white font-playfair font-bold text-sm shrink-0">
            ОМ
          </div>
          {!collapsed && (
            <span className="ml-3 font-playfair font-bold text-ocean-500 truncate">
              Админ-панель
            </span>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {sidebarItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                  isActive
                    ? "bg-ocean-50 text-ocean-500"
                    : "text-gray-600 hover:bg-gray-50 hover:text-ocean-500",
                  collapsed && "justify-center"
                )}
                title={collapsed ? item.label : undefined}
              >
                <span className="text-lg shrink-0">{item.icon}</span>
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Collapse toggle */}
        <div className="p-3 border-t border-gray-100">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-gray-400 hover:bg-gray-50 hover:text-ocean-500 transition-all"
          >
            <span className="text-sm">{collapsed ? "→" : "←"}</span>
            {!collapsed && <span className="text-sm">Свернуть</span>}
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 lg:px-8 sticky top-0 z-30">
          <h1 className="text-xl font-playfair font-bold text-ocean-500 lg:hidden">
            Админ-панель
          </h1>
          <div className="flex items-center gap-4 ml-auto">
            <span className="text-sm text-gray-500 hidden sm:block">
              Ольга Монаенкова
            </span>
            <div className="w-9 h-9 rounded-full bg-ocean-100 flex items-center justify-center text-ocean-500 font-bold text-sm">
              ОМ
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6 lg:p-8 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
