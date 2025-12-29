/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens:{
        // 'md-lg':{min:1000px, max:1500px}
        'lg-xl':{min:'1200px', max:'1600px'}
      },
    },
  },
  plugins: [],
};
