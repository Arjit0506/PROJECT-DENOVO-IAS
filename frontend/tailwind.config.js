/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#EEF3FB",
          100: "#D5E1F5",
          200: "#ACC3EB",
          300: "#7DA1DF",
          400: "#4A78CC",
          500: "#2454AD",
          600: "#173D86",
          700: "#102C64",
          800: "#0B1F44",
          900: "#07142E",
        },
        gold: {
          50: "#FDF9EE",
          100: "#FAF0D1",
          200: "#F4DD9D",
          300: "#ECC766",
          400: "#E1B03D",
          500: "#C89B3C",
          600: "#A87B24",
          700: "#855D1B",
          800: "#6B4A1A",
          900: "#583D18",
        },
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        serif: ["'Playfair Display'", "Georgia", "serif"],
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(11, 31, 68, 0.08)",
        gold: "0 10px 30px -10px rgba(200, 155, 60, 0.35)",
      },
    },
  },
  plugins: [],
};
