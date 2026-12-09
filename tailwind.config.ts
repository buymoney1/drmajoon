// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-vazir)', 'sans-serif'],
      },
      colors: {
        // Dark Forest Green — primary brand
        primary: {
          DEFAULT: '#263F37',
          dark: '#1B2E28',
          light: '#35584B',
          soft: '#EEF3F0',
        },
        // Deep Burgundy / Plum — secondary brand
        burgundy: {
          DEFAULT: '#563D48',
          dark: '#452F39',
          light: '#6E5060',
          soft: '#F6F0F2',
        },
        // Warm neutrals
        cream: '#EAE1D9',
        ivory: '#F8F5F0',
        charcoal: '#292727',
        gold: '#B69A70',
        'gold-dark': '#8F7752',
        border: '#DCD2C6',
      },
      boxShadow: {
        'soft': '0 2px 16px rgba(41, 39, 39, 0.045)',
        'card': '0 14px 40px -18px rgba(41, 39, 39, 0.18)',
        'lift': '0 24px 60px -28px rgba(38, 63, 55, 0.32)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
export default config;
