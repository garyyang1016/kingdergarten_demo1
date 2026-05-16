import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        blue: {
          50: "#EDF5FC",
          100: "#D6E9F8",
          400: "#6AB0F3",
          600: "#4A90D9",
          800: "#2B5A8C",
          900: "#1E3A5F",
        },
        yellow: {
          50: "#FFFDF5",
          100: "#FFF3CD",
          300: "#F9E076",
          500: "#F5C842",
          700: "#D4A017",
        },
      },
      fontFamily: {
        sans: ['"Noto Sans TC"', "sans-serif"],
      },
      borderRadius: {
        xl: "16px",
      },
    },
  },
  plugins: [],
} satisfies Config;
