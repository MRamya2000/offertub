/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens:{
        'lg-xl':{min:'1200px', max:'1700px'}
      }
    },
  },
  plugins: [],
};
