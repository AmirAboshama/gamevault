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
        background: "var(--background)",
        foreground: "var(--foreground)",
        ludex: {
          bg: "#181B20",
          surface: "#23272E",
          "surface-alt": "#2C313A",
          border: "#343A45",
          navy: "#33406B",
          accent: "#1CA7C4",
          "accent-ink": "#0B3A44",
          gold: "#E8B13D",
          muted: "#8A93A3",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)"],
        mono: ["var(--font-geist-mono)"],
      },
    },
  },
  plugins: [],
};
export default config;
