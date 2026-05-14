"use client";

import { cn } from "@/lib/utils/cn";
import { Status } from "@/types";

export function StatusBadge({ status }: { status: Status }) {
  const styles = {
    DRAFT: "bg-gray-100 text-gray-600",
    PUBLISHED: "bg-green-100 text-green-700",
    SCHEDULED: "bg-blue-100 text-blue-700",
    ARCHIVED: "bg-orange-100 text-orange-700",
  };

  const labels = {
    DRAFT: "Черновик",
    PUBLISHED: "Опубликован",
    SCHEDULED: "Запланирован",
    ARCHIVED: "В архиве",
  };

  return (
    <span className={cn("px-2.5 py-1 rounded-full text-xs font-medium", styles[status])}>
      {labels[status]}
    </span>
  );
}

export function TourTypeBadge({ type }: { type: string }) {
  return (
    <span className="px-2 py-0.5 rounded bg-ocean-50 text-ocean-500 text-xs">
      {type}
    </span>
  );
}
