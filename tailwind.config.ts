import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FDF2F8", // Rose-50/Cream-ish
        foreground: "#881337", // Rose-900/Burgundy
        accent: "#BE123C",     // Rose-700
        gold: "#D4AF37",       // Gold
        paper: "#FFF1F2",      // Rose-50 lighter
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
        handwriting: ['"Dancing Script"', 'cursive'],
      },
      backgroundImage: {
        "elegant-gradient": "linear-gradient(to bottom, #FDF2F8, #FFF1F2)",
      },
      animation: {
        'fade-in': 'fadeIn 1.5s ease-out forwards',
        'fade-up': 'fadeUp 1s ease-out forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
};
export default config;
