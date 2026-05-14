"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils/cn";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "glass" | "gradient" | "outline";
  padding?: "none" | "sm" | "md" | "lg";
  hover?: boolean;
  interactive?: boolean;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "default", padding = "md", hover = true, interactive = false, children, ...props }, ref) => {
    const variants = {
      default: "bg-white shadow-sm border border-gray-100",
      glass: "glass border border-white/20",
      gradient: "bg-gradient-to-br from-ocean-500 to-ocean-600 text-white",
      outline: "border-2 border-ocean-100 bg-transparent",
    };

    const paddings = {
      none: "",
      sm: "p-4",
      md: "p-6",
      lg: "p-8",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-2xl transition-all duration-300",
          variants[variant],
          paddings[padding],
          hover && "hover:shadow-lg hover:-translate-y-1",
          interactive && "cursor-pointer active:scale-[0.98]",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

export default Card;
