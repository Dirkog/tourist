"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils/cn";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "link";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", isLoading, leftIcon, rightIcon, children, disabled, ...props }, ref) => {
    const variants = {
      primary: "bg-ocean-500 text-white hover:bg-ocean-600 shadow-lg shadow-ocean-500/25",
      secondary: "bg-sunset-500 text-white hover:bg-sunset-600 shadow-lg shadow-sunset-500/25",
      outline: "border-2 border-ocean-500 text-ocean-500 hover:bg-ocean-500 hover:text-white",
      ghost: "text-ocean-500 hover:bg-ocean-50",
      link: "text-ocean-500 underline-offset-4 hover:underline p-0 h-auto",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm rounded-full",
      md: "px-6 py-2.5 text-base rounded-full",
      lg: "px-8 py-3.5 text-lg rounded-full",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95",
          variants[variant],
          variant !== "link" && sizes[size],
          className
        )}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && (
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        )}
        {!isLoading && leftIcon}
        {children}
        {!isLoading && rightIcon}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
