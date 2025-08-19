import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{ts,tsx}"
  ],
  theme: {
    container: { center: true, padding: "1rem" },
    extend: {
      colors: {
        ink: "#0B1220",
        card: "#0f162e",
        accent: "#7c3aed",     // violet
        accent2: "#06b6d4",    // cyan
        accent3: "#f59e0b"     // amber
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(0,0,0,0.35)"
      },
    },
    fontFamily: {},
  },
  plugins: [],
} satisfies Config;
