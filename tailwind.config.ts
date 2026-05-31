import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        terracotta: "#C4622D",
        sage: "#7A8C6E",
        sand: "#F2E8D9",
        forest: "#2C3B2D",
        amber: "#D4A853",
        background: "var(--sand)",
        foreground: "var(--forest)",
        primary: {
          DEFAULT: "var(--terracotta)",
          foreground: "var(--sand)",
        },
        secondary: {
          DEFAULT: "var(--sage)",
          foreground: "var(--sand)",
        },
        muted: {
          DEFAULT: "#E5DCC9",
          foreground: "#5A6856",
        },
        border: "rgba(124, 98, 70, 0.15)",
        ring: "var(--terracotta)",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [],
};

export default config;
