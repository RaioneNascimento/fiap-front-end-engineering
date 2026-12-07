/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        fiap: {
          navy: "#071426",
          red: "#ED1C24",
          blue: "#3D7BFF",
          mist: "#E8EDF3",
          paper: "#F7F8FA",
        },
      },
    },
  },
  plugins: [],
};
