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
        warm: {
          bg: '#f5f0e8',
          title: '#9b2c2c',
          body: '#3d3529',
          secondary: '#8a7e6b',
          hover: '#c53030',
          divider: '#d9cfc0',
        },
      },
    },
  },
  plugins: [],
};
