"use client";

import { useState } from "react";
import { cn } from "@/lib/utils/cn";

const tabs = [
  { id: "general", label: "Общие" },
  { id: "seo", label: "SEO" },
  { id: "contacts", label: "Контакты" },
  { id: "notifications", label: "Уведомления" },
  { id: "languages", label: "Языки" },
  { id: "integrations", label: "Интеграции" },
  { id: "security", label: "Безопасность" },
];

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState("general");

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-playfair font-bold text-ocean-500">Настройки сайта</h1>

      <div className="flex gap-1 overflow-x-auto pb-2 bg-white rounded-xl p-1 border border-gray-100">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "px-5 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all",
              activeTab === tab.id
                ? "bg-ocean-500 text-white"
                : "text-gray-600 hover:bg-ocean-50 hover:text-ocean-500"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        {activeTab === "general" && (
          <div className="space-y-6 max-w-2xl">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Название сайта (RU)</label>
              <input className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-ocean-400 outline-none" defaultValue="Города и Реки" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Описание (RU)</label>
              <textarea className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-ocean-400 outline-none resize-none" rows={3} defaultValue="Персональный сайт турагента Ольги Монаенковой" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Логотип</label>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-ocean-500 flex items-center justify-center text-white font-playfair font-bold">ОМ</div>
                <button className="px-4 py-2 rounded-lg bg-gray-100 text-gray-600 text-sm hover:bg-gray-200 transition-colors">Загрузить новый</button>
              </div>
            </div>
            <div className="pt-4">
              <button className="btn-primary">Сохранить изменения</button>
            </div>
          </div>
        )}

        {activeTab === "seo" && (
          <div className="space-y-6 max-w-2xl">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Глобальный meta-title</label>
              <input className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-ocean-400 outline-none" placeholder="%s | Города и Реки" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Глобальный meta-description</label>
              <textarea className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-ocean-400 outline-none resize-none" rows={3} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">robots.txt</label>
              <textarea className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-ocean-400 outline-none resize-none font-mono text-sm" rows={6} defaultValue={`User-agent: *\nAllow: /\nSitemap: https://gorodareki.ru/sitemap.xml`} />
            </div>
            <div className="pt-4">
              <button className="btn-primary">Сохранить</button>
            </div>
          </div>
        )}

        {activeTab === "contacts" && (
          <div className="space-y-6 max-w-2xl">
            {["Телефон", "Email", "WhatsApp", "Telegram", "VK", "Адрес"].map((field) => (
              <div key={field}>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">{field}</label>
                <input className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-ocean-400 outline-none" placeholder={`Введите ${field.toLowerCase()}`} />
              </div>
            ))}
            <div className="pt-4">
              <button className="btn-primary">Сохранить контакты</button>
            </div>
          </div>
        )}

        {activeTab === "languages" && (
          <div className="space-y-6 max-w-2xl">
            <div className="space-y-3">
              {[
                { code: "ru", label: "Русский", flag: "🇷🇺" },
                { code: "en", label: "English", flag: "🇬🇧" },
                { code: "zh", label: "中文", flag: "🇨🇳" },
                { code: "de", label: "Deutsch", flag: "🇩🇪" },
              ].map((lang) => (
                <label key={lang.code} className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors">
                  <input type="checkbox" defaultChecked className="w-5 h-5 text-ocean-500" />
                  <span className="text-2xl">{lang.flag}</span>
                  <div>
                    <div className="font-medium text-ocean-500">{lang.label}</div>
                    <div className="text-xs text-gray-400">{lang.code}</div>
                  </div>
                </label>
              ))}
            </div>
            <div className="pt-4">
              <button className="btn-primary">Сохранить языки</button>
            </div>
          </div>
        )}

        {!["general", "seo", "contacts", "languages"].includes(activeTab) && (
          <div className="text-center py-12 text-gray-400">
            <div className="text-4xl mb-4">🚧</div>
            <p>Этот раздел находится в разработке</p>
          </div>
        )}
      </div>
    </div>
  );
}
