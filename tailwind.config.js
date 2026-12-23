/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      screens: {
        '3xl': '1920px',
      },

      fontFamily: {
        manrope: ["Manrope", "sans-serif"],
        raleway: ["Raleway", "sans-serif"],
        radioCanadaBig: ["Radio Canada Big", "sans-serif"],
      },   

      colors: {
        primary: "#3e6eb4",
        secondary: "#2b59ff",
        accent: "#00c6ae",

        text: {
          white: "#ffffff",
          active: "#3e6eb4",
          dark: "#1e1c26",
          darker: "#141219",
          grey: "#696969",
        },

        input: {
          border: "#959595",
        },
      },

      backgroundImage: {
        "brand-gradient":
          "linear-gradient(90deg, rgba(205,96,40,1) 11%, rgba(62,110,180,1) 100%)",
      },         
    },
  },
  plugins: [],
}