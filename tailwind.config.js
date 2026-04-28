/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#0f1a2b", 2: "#3b475a", 3: "#6b7689" },
        line: { DEFAULT: "#e3e6ec", 2: "#eef0f4" },
        canvas: "#fafaf7",
        brand: { DEFAULT: "#0b3d91", dark: "#082c69", light: "#e6ecf6" },
        ok: { DEFAULT: "#047857", light: "#ecfdf5" },
        warn: { DEFAULT: "#a87a17", light: "#fff7e6" },
        err: { DEFAULT: "#b91c1c", light: "#fef2f2" },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      borderRadius: { sm: "3px", DEFAULT: "4px" },
    },
  },
  plugins: [],
};
