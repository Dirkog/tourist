"use client";

import { useState } from "react";
import { cn } from "@/lib/utils/cn";

const folders = ["Все", "Туры", "Статьи", "Страницы", "Галерея", "Логотипы"];

export default function AdminMediaPage() {
  const [activeFolder, setActiveFolder] = useState("Все");
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    // TODO: upload files
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-playfair font-bold text-ocean-500">Медиа-библиотека</h1>
        <button className="btn-primary">+ Загрузить файлы</button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {folders.map((folder) => (
          <button
            key={folder}
            onClick={() => setActiveFolder(folder)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
              activeFolder === folder
                ? "bg-ocean-500 text-white"
                : "bg-white text-gray-600 hover:bg-ocean-50 border border-gray-200"
            )}
          >
            {folder}
          </button>
        ))}
      </div>

      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        className={cn(
          "border-2 border-dashed rounded-2xl p-12 text-center transition-all",
          dragOver
            ? "border-ocean-500 bg-ocean-50"
            : "border-gray-200 bg-white"
        )}
      >
        <div className="text-4xl mb-4">📁</div>
        <h3 className="font-playfair text-xl text-ocean-500 mb-2">
          Перетащите файлы сюда
        </h3>
        <p className="text-gray-500 mb-4">или нажмите кнопку «Загрузить файлы»</p>
        <p className="text-xs text-gray-400">
          Поддерживаются: JPG, PNG, WEBP, AVIF, MP4. Макс. 10 МБ.
        </p>
      </div>
    </div>
  );
}
