/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        vedic: {
          maroon: "#7B1113",
          maroondark: "#5E0B0D",
          gold: "#D48B16",
          goldlight: "#F59E0B",
          saffron: "#EA580C",
          cream: "#FCF8F2",
          parchment: "#F6EFE3",
        },
      },
    },
  },
  plugins: [],
};
