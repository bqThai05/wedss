import daisyui from "daisyui";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // THÊM VÀO ĐÂY
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      keyframes: { // <-- Thêm vào đây
      'fade-in-down': {
        '0%': { opacity: '0', transform: 'translateY(-20px)' },
        '100%': { opacity: '1', transform: 'translateY(0)' },
      },
    },
    animation: { // <-- Thêm vào đây
      'fade-in-down': 'fade-in-down 0.3s ease-out',
    },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: ["light", "dark", "cupcake"], // Tuỳ chỉnh theme
  },
}
