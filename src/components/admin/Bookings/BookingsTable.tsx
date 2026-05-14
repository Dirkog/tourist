"use client";

import { cn } from "@/lib/utils/cn";
import { BookingStatus } from "@/types";

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  const styles = {
    NEW: "bg-coral-50 text-coral-500",
    IN_PROGRESS: "bg-blue-50 text-blue-600",
    COMPLETED: "bg-green-50 text-green-700",
    ARCHIVED: "bg-gray-100 text-gray-500",
  };

  const labels = {
    NEW: "Новая",
    IN_PROGRESS: "В работе",
    COMPLETED: "Обработана",
    ARCHIVED: "В архиве",
  };

  return (
    <span className={cn("px-2.5 py-1 rounded-full text-xs font-medium", styles[status])}>
      {labels[status]}
    </span>
  );
}
