import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef5ff",
          100: "#d9e8ff",
          500: "#3478f6",
          600: "#2463df",
          700: "#1e4fb8",
          900: "#172b55"
        }
      }
    }
  },
  plugins: []
};

export default config;
