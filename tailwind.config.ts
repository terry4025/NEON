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
        brand: {
          yellow: "#FFFF00",
          dark: "#0a0a0a",
          light: "#f5f5f5"
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)"],
        display: ["var(--font-oswald)"],
      },
    },
  },
  plugins: [],
};
export default config;
