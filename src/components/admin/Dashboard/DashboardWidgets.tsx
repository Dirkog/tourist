"use client";

import { useEffect, useState } from "react";

interface Stats {
  tours: number;
  articles: number;
  bookings: number;
  reviews: number;
  pendingBookings: number;
}

export default function DashboardWidgets({ stats }: { stats: Stats }) {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const widgets = [
    {
      label: "Туры",
      value: stats.tours,
      icon: "✈️",
      color: "bg-ocean-50 text-ocean-500",
      href: "/admin/tours",
    },
    {
      label: "Статьи",
      value: stats.articles,
      icon: "📝",
      color: "bg-sunset-50 text-sunset-500",
      href: "/admin/articles",
    },
    {
      label: "Заявки",
      value: stats.bookings,
      icon: "📋",
      color: "bg-turquoise-50 text-turquoise-500",
      href: "/admin/bookings",
      badge: stats.pendingBookings > 0 ? stats.pendingBookings : undefined,
    },
    {
      label: "Отзывы",
      value: stats.reviews,
      icon: "⭐",
      color: "bg-coral-50 text-coral-500",
      href: "/admin/reviews",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {widgets.map((widget, index) => (
        <a
          key={widget.label}
          href={widget.href}
          className="group bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md hover:border-ocean-200 transition-all duration-300"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="flex items-start justify-between mb-4">
            <div className={`w-12 h-12 rounded-xl ${widget.color} flex items-center justify-center text-2xl`}>
              {widget.icon}
            </div>
            {widget.badge && (
              <span className="px-2.5 py-1 rounded-full bg-coral-500 text-white text-xs font-bold animate-pulse">
                +{widget.badge}
              </span>
            )}
          </div>
          <div className="text-3xl font-playfair font-bold text-ocean-500 mb-1">
            {animated ? <CountUp end={widget.value} /> : 0}
          </div>
          <div className="text-sm text-gray-500 group-hover:text-ocean-500 transition-colors">
            {widget.label}
          </div>
        </a>
      ))}
    </div>
  );
}

function CountUp({ end }: { end: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (end === 0) return;
    const duration = 1000;
    const steps = 30;
    const increment = end / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [end]);

  return <>{count}</>;
}
