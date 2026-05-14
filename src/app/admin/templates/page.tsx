"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import { ALL_TEMPLATES } from "@/lib/templates/registry";
import { TemplateType } from "@/types";

const typeTabs: { value: TemplateType | "ALL"; label: string }[] = [
  { value: "ALL", label: "Все" },
  { value: "PAGE", label: "Страницы" },
  { value: "ARTICLE", label: "Статьи" },
  { value: "TOUR_CARD", label: "Карточки туров" },
  { value: "HERO", label: "Hero" },
];

export default function AdminTemplatesPage() {
  const [activeType, setActiveType] = useState<TemplateType | "ALL">("ALL");

  const filtered = activeType === "ALL" ? ALL_TEMPLATES : ALL_TEMPLATES.filter((t) => t.type === activeType);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-playfair font-bold text-ocean-500">Библиотека шаблонов</h1>
        <Link href="/admin/templates/new" className="btn-primary">
          + Создать шаблон
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {typeTabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveType(tab.value)}
            className={cn(
              "px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all",
              activeType === tab.value
                ? "bg-ocean-500 text-white shadow-md"
                : "bg-white text-gray-600 hover:bg-ocean-50 hover:text-ocean-500 border border-gray-200"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map((template) => (
          <div
            key={template.id}
            className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300"
          >
            <div className="aspect-[4/3] bg-gray-100 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-ocean-100 to-sunset-100" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl opacity-30">
                  {template.type === "PAGE" && "📄"}
                  {template.type === "ARTICLE" && "📝"}
                  {template.type === "TOUR_CARD" && "✈️"}
                  {template.type === "HERO" && "🎬"}
                </span>
              </div>
              {template.isDefault && (
                <span className="absolute top-3 left-3 px-2 py-1 rounded-full bg-ocean-500 text-white text-xs font-medium">
                  По умолчанию
                </span>
              )}
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-500 text-xs">
                  {template.type}
                </span>
              </div>
              <h3 className="font-playfair text-lg text-ocean-500 font-semibold mb-1 group-hover:text-sunset-500 transition-colors">
                {template.name}
              </h3>
              <p className="text-sm text-gray-500 line-clamp-2 mb-4">
                {template.description}
              </p>
              <div className="flex gap-2">
                <Link
                  href={`/admin/templates/${template.id}`}
                  className="flex-1 text-center px-4 py-2 rounded-xl bg-ocean-50 text-ocean-500 text-sm font-medium hover:bg-ocean-100 transition-colors"
                >
                  Редактировать
                </Link>
                <Link
                  href={`/admin/templates/${template.id}/preview`}
                  className="px-4 py-2 rounded-xl bg-gray-50 text-gray-500 text-sm font-medium hover:bg-gray-100 transition-colors"
                >
                  Превью
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
