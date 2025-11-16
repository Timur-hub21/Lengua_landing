/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./app/**/*.{js,ts,jsx,tsx}",
      "./pages/**/*.{js,ts,jsx,tsx}",
      "./components/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        fontFamily: {
          'sf-rounded': ['"SF Pro Rounded"', 'sans-serif'],
          'sf-display': ['"SF Pro Display"', 'sans-serif'],
        },
      },
    },
    plugins: [],
  }
  