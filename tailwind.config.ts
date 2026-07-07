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
        cream: "#ffffe8",
        paper: "#f7f1f1",
        "green-vivo": {
          100: "#dfffdd",
          200: "#99e297",
          300: "#1e721b",
          500: "#003600",
        },
        night: {
          100: "#a9b1b1",
          200: "#818989",
          300: "#041414",
          400: "#020c0c",
          500: "#031408",
        },
        yellow: {
          brand: "#fcdf15",
          star: "#fff708",
        },
        cyan: {
          light: "#c7f2ff",
          accent: "#70ebfb",
          tag: "#a0f0fa",
          mid: "#418892",
          pale: "#dfffff",
        },
        text: {
          body: "#283b46",
          muted: "#92810c",
        },
        faq: {
          bg: "#f5faf1",
        },
        quote: {
          bg: "#002800",
        },
      },
      fontFamily: {
        slab: ["var(--font-hepta-slab)", "serif"],
        manrope: ["var(--font-manrope)", "sans-serif"],
        satoshi: ["var(--font-satoshi)", "sans-serif"],
        "roboto-slab": ["var(--font-roboto-slab)", "serif"],
        fraunces: ["var(--font-fraunces)", "serif"],
      },
      boxShadow: {
        hero: "0px 20px 25px -5px rgba(0,0,0,0.1), 0px 8px 10px -6px rgba(0,0,0,0.1)",
        btn: "0px 10px 15px -3px rgba(30,114,27,0.3), 0px 4px 6px -4px rgba(30,114,27,0.3)",
        card: "0px 8px 24px 0px rgba(0,54,0,0.1)",
        quote: "0px 14px 34px 0px rgba(0,26,0,0.35)",
        product: "0px 8px 24px 0px rgba(4,20,20,0.08)",
        featured: "0px 18px 48px 0px rgba(4,20,20,0.28)",
        player: "0px 18px 40px 0px rgba(0,0,0,0.2)",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
