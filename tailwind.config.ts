export default {
  content: [
    "./components/**/*.{vue,js,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./app.vue",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#3A0F4B",
        "soft-2": "#DAD2DE",
        "primary-lite-2": "#e7f5f4",
        "mode-dark": "#20202A",
        "minab-dark-section": "#1e293b",
        "primary-lite-3": "#321440",
        "products-b": "e2d6e4",
        minab: "#20202A80",
      },
    },
  },
  plugins: [],
  darkMode: "class",
};
