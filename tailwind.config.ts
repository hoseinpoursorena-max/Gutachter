import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#14213d",
        graphite: "#243042",
        line: "#d8e0ea",
        mist: "#f5f8fb",
        trust: "#0f766e",
        signal: "#c58a2b"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(20, 33, 61, 0.08)",
        card: "0 10px 28px rgba(20, 33, 61, 0.06)"
      }
    },
  },
  plugins: [],
};

export default config;
