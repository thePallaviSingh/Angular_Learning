// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: [],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }


/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{html,ts}",   // 👈 this line is CRITICAL
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

