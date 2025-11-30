import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#4A90E2",
          50: "#EBF4FD",
          100: "#D6E9FA",
          200: "#ADD3F5",
          300: "#84BDF0",
          400: "#5BA5E8",
          500: "#4A90E2",
          600: "#3A7BC8",
          700: "#2D5F9E",
          800: "#1F4374",
          900: "#12274A",
        },
        lightBlue: "#5BA5E8",
        accentBlue: "#3A7BC8",
        techBlue: "#6FB1F0",
        background: {
          DEFAULT: "#F8FBFF",
          light: "#F8FBFF",
        },
        text: {
          DEFAULT: "#1A1A1A",
          secondary: "#4A5568",
          muted: "#718096",
        },
        secondary: {
          200: "#E8F3FF",
          500: "#5BA5E8",
          600: "#4A90E2",
        },
        warning: {
          500: "#f59e0b",
        },
        error: {
          500: "#ef4444",
          600: "#dc2626",
        },
        foreground: "#1A1A1A",
        muted: {
          DEFAULT: "#F1F5F9",
          foreground: "#718096",
        },
        popover: {
          DEFAULT: "#FFFFFF",
          foreground: "#1A1A1A",
        },
        input: "#E8F3FF",
        ring: "#4A90E2",
      },
      fontFamily: {
        sans: ['Verdana', 'system-ui', 'sans-serif'],
        heading: ['Verdana', 'system-ui', 'sans-serif'],
        body: ['Verdana', 'system-ui', 'sans-serif'],
        mono: ['Consolas', 'Monaco', 'monospace'],
      },
      borderRadius: {
        DEFAULT: '10px',
        'md': '10px',
        'lg': '12px',
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "hex-float": {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-10px) rotate(5deg)" },
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "hex-float": "hex-float 6s ease-in-out infinite",
        shimmer: "shimmer 2s infinite",
      },
    },
  },
  plugins: [],
};
export default config;

