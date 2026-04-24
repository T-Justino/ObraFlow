import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#f4f7f4",
        foreground: "#122118",
        muted: "#5f6f64",
        border: "#d6dfd7",
        card: "#fbfcfb",
        accent: "#1d4f38",
        accentSoft: "#d8e7de"
      },
      boxShadow: {
        soft: "0 18px 50px -24px rgba(18, 33, 24, 0.25)"
      },
      fontFamily: {
        sans: ["Segoe UI", "Tahoma", "Geneva", "Verdana", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
