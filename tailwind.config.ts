import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        school: {
          primary: "#4a1d96",
          secondary: "#7c3aed",
          accent: "#10b981",
          dark: "#2d1b69", // Dark purple instead of black
          light: "#f8fafc",
          "light-purple": "#f3f4f6",
        },
        text: {
          primary: "#334155", // Dark gray instead of black
          secondary: "#64748b", // Medium gray
          light: "#f8fafc",
        },
        background: {
          primary: "#ffffff",
          secondary: "#f8fafc",
          accent: "#faf5ff", // Very light purple
        },
      },
      fontFamily: {
        tamil: ["Noto Sans Tamil", "sans-serif"],
        sans: ["Poppins", "Inter", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-in-out",
        "slide-up": "slideUp 0.6s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(30px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
