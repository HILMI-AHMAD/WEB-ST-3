/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./js/**/*.js"
  ],

  theme: {
    extend: {
      colors: {
        cream: "#F8F8FF",
        creamSoft: "#EEEDFF",

        forest: "#1D1B35",
        emeraldDeep: "#6046CA",

        gold: "#7965E8",
        goldBright: "#65DCCB",
        goldDeep: "#6043BD",

        aurora: {
          purple: "#A78BFA",
          blue: "#60A5FA",
          mint: "#6EE7D0",
          pink: "#F9A8D4",
          lavender: "#DDD6FE",
          white: "#FFFFFF",
          dark: "#1D1B35"
        }
      },

      fontFamily: {
        sans: [
          "Poppins",
          "system-ui",
          "sans-serif"
        ],

        mono: [
          "Geist Mono",
          "ui-monospace",
          "SFMono-Regular",
          "monospace"
        ]
      }
    }
  },

  plugins: []
};