/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#F0F4FA",
          100: "#DCE5F4",
          200: "#BACCE9",
          300: "#8BA9D9",
          400: "#5880C4",
          500: "#355DA6",
          600: "#244787",
          700: "#193366",
          800: "#0F2147",
          900: "#09132B",
          950: "#050B1A",
        },
        cobalt: {
          50: "#EFF6FF",
          100: "#DBEAFE",
          200: "#BFDBFE",
          300: "#93C5FD",
          400: "#60A5FA",
          500: "#3B82F6",
          600: "#2563EB",
          700: "#1D4ED8",
          800: "#1E40AF",
          900: "#1E3A8A",
        },
        terracotta: {
          50: "#FFF4F1",
          100: "#FFE6DF",
          200: "#FFCABD",
          300: "#FFA38D",
          400: "#F87153",
          500: "#E24E2E",
          600: "#C7391C",
          700: "#A32B14",
          800: "#862514",
          900: "#6F2316",
        },
        paper: {
          50: "#FCFBF8",
          100: "#F7F5F0",
          200: "#EDE9DF",
          300: "#DFD9CB",
        },
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        serif: ["'Playfair Display'", "Georgia", "serif"],
      },
      boxShadow: {
        glass: "0 10px 34px -8px rgba(9, 19, 43, 0.10)",
        card: "0 1px 3px rgba(9, 19, 43, 0.06), 0 12px 28px -12px rgba(9, 19, 43, 0.08)",
        cobalt: "0 12px 28px -8px rgba(37, 99, 235, 0.36)",
        ink: "0 14px 32px -10px rgba(9, 19, 43, 0.38)",
      },
    },
  },
  plugins: [],
};
