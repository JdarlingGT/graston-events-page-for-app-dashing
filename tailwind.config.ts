import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#3056d3",
          light: "#3d6dde",
          dark: "#2539a5",
        },
        secondary: {
          DEFAULT: "#13c296",
          light: "#24d2a5",
          dark: "#0e9f79",
        },
        warning: "#fbbf24",
        danger: "#ef4444",
        success: "#22c55e",
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
