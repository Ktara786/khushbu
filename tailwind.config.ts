import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { canvas: "#F5F5FA", ink: "#171725", brand: "#8B75D8", accent: "#A99AEF", muted: "#62627A" },
      fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
      boxShadow: { glass: "0 12px 40px -14px rgba(110,90,200,.28)", float: "0 20px 50px -18px rgba(80,60,170,.35)" },
    },
  },
  plugins: [],
};
export default config;
