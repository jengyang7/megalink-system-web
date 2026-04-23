import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: {
            50: "#eef4fb",
            100: "#d4e4f4",
            200: "#a8c6e8",
            300: "#7ba8dc",
            400: "#4e8bd0",
            500: "#2a6cbf",
            600: "#1f54a0",
            700: "#194382",
            800: "#143570",
            900: "#0f2a5a",
            950: "#081a3e",
          },
          orange: {
            400: "#ff8a3d",
            500: "#f26522",
            600: "#d94f12",
            700: "#b03e0a",
          },
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Noto Sans",
          "Noto Sans SC",
          "sans-serif",
        ],
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(15, 42, 90, 0.25)",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out both",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
