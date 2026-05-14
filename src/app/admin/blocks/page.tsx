"use client";

import { useState } from "react";
import { BLOCK_REGISTRY } from "@/lib/blocks/registry";
import { cn } from "@/lib/utils/cn";

const categories = [
  { value: "all", label: "Все" },
  { value: "basic", label: "Базовые" },
  { value: "media", label: "Медиа" },
  { value: "content", label: "Контент" },
  { value: "interactive", label: "Интерактивные" },
  { value: "commerce", label: "Коммерция" },
];

export default function AdminBlocksPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = activeCategory === "all"
    ? BLOCK_REGISTRY
    : BLOCK_REGISTRY.filter((b) => b.category === activeCategory);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-playfair font-bold text-ocean-500">Библиотека блоков</h1>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setActiveCategory(cat.value)}
            className={cn(
              "px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all",
              activeCategory === cat.value
                ? "bg-ocean-500 text-white shadow-md"
                : "bg-white text-gray-600 hover:bg-ocean-50 hover:text-ocean-500 border border-gray-200"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((block) => (
          <div
            key={block.type}
            className="bg-white rounded-xl p-5 border border-gray-100 hover:border-ocean-200 hover:shadow-md transition-all cursor-grab active:cursor-grabbing"
          >
            <div className="flex items-start justify-between mb-3">
              <span className="text-2xl">{block.icon}</span>
              <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-500 text-xs">
                {block.category}
              </span>
            </div>
            <h3 className="font-medium text-ocean-500 mb-1">{block.label}</h3>
            <p className="text-sm text-gray-500">{block.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
