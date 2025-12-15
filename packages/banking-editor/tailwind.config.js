/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bank-primary': '#1e40af',
        'bank-secondary': '#3b82f6',
        'suggestion-add': '#dcfce7',
        'suggestion-delete': '#fee2e2',
        'comment-highlight': '#fef9c3',
      },
    },
  },
  plugins: [],
}
