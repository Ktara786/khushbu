import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "rgb(var(--canvas) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        brand: "#8B75D8",
        accent: "#A99AEF",
        muted: "rgb(var(--muted) / <alpha-value>)",
      },
      fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
      boxShadow: {
        glass: "0 12px 40px -14px rgba(110,90,200,.28)",
        float: "0 20px 50px -18px rgba(80,60,170,.35)",
        "glass-dark": "0 12px 40px -14px rgba(0,0,0,.55)",
        "float-dark": "0 20px 50px -18px rgba(0,0,0,.6)",
      },
    },
  },
  plugins: [],
};
export default config;
