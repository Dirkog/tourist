import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ocean: {
          50: "#e6f2f5",
          100: "#b3dce6",
          200: "#80c5d6",
          300: "#4daec6",
          400: "#1a97b6",
          500: "#0B3D4C",
          600: "#09313d",
          700: "#07252e",
          800: "#05181f",
          900: "#020c0f",
        },
        sunset: {
          50: "#fdf5ed",
          100: "#f9e0c8",
          200: "#f5cba3",
          300: "#f1b67e",
          400: "#eda159",
          500: "#F4A261",
          600: "#c3824e",
          700: "#92623a",
          800: "#624127",
          900: "#312113",
        },
        coral: {
          50: "#fdedea",
          100: "#f9c8bf",
          200: "#f5a394",
          300: "#f17e69",
          400: "#ed593e",
          500: "#E76F51",
          600: "#b95941",
          700: "#8b4331",
          800: "#5c2d20",
          900: "#2e1610",
        },
        warmwhite: "#FAF8F5",
        softblack: "#2A2A2A",
        turquoise: {
          DEFAULT: "#2A9D8F",
          50: "#e8f6f4",
          100: "#b5e3dd",
          200: "#82d0c6",
          300: "#4fbdaf",
          400: "#2A9D8F",
          500: "#227e72",
          600: "#1b5e56",
          700: "#133f39",
          800: "#0c1f1d",
          900: "#06100e",
        },
      },
      fontFamily: {
        playfair: ["var(--font-playfair)", "serif"],
        inter: ["var(--font-inter)", "sans-serif"],
        cormorant: ["var(--font-cormorant)", "serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "fade-in-up": "fadeInUp 0.7s ease-out forwards",
        "fade-in-down": "fadeInDown 0.7s ease-out forwards",
        "slide-in-left": "slideInLeft 0.5s ease-out forwards",
        "slide-in-right": "slideInRight 0.5s ease-out forwards",
        "scale-in": "scaleIn 0.4s ease-out forwards",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeInDown: {
          "0%": { opacity: "0", transform: "translateY(-30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-40px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(40px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.9)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
