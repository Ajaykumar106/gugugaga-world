import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "on-secondary-fixed-variant": "#4b472b",
        "surface-container-low": "#ffffff",
        "primary-fixed": "#e1e1f5",
        "warm-cream": "#FFF8E9",
        "on-tertiary-fixed-variant": "#4b463c",
        "primary-fixed-dim": "#c5c5d8",
        "on-secondary": "#ffffff",
        "on-primary-container": "#656677",
        "surface-dim": "#f5f5f5",
        "on-secondary-fixed": "#1f1c04",
        "inverse-surface": "#303030",
        "surface-container": "#fafafa",
        "inverse-primary": "#c5c5d8",
        "surface-container-highest": "#e5e5e5",
        "surface-bright": "#ffffff",
        "surface-container-lowest": "#ffffff",
        "tertiary-fixed-dim": "#cdc6b8",
        "surface-tint": "#5c5d6e",
        "secondary-fixed": "#eae3bc",
        "on-background": "#000000",
        "on-secondary-container": "#686344",
        "elegant-charcoal": "#2B514D",
        "secondary-fixed-dim": "#cec7a2",
        "on-primary-fixed-variant": "#444655",
        "tertiary-container": "#f4f4f5",
        "on-error": "#ffffff",
        "surface": "#ffffff",
        "primary": "#000000",
        "surface-container-high": "#f0f0f0",
        "on-tertiary-fixed": "#1e1b13",
        "soft-sage": "#71717a",
        "digital-lavender": "#00B4AD", // NOTE: This is actually brand teal, not lavender. Named for legacy reasons.
        "outline": "#e5e5e5",
        "on-primary-fixed": "#191b29",
        "primary-container": "#f4f4f5",
        "on-surface": "#000000",
        "outline-variant": "#e5e5e5",
        "tertiary": "#52525b",
        "tertiary-fixed": "#e9e2d3",
        "on-tertiary-container": "#6c675c",
        "secondary": "#52525b",
        "on-surface-variant": "#52525b",
        "on-primary": "#ffffff",
        "error-container": "#ffdad6",
        "surface-variant": "#f4f4f5",
        "background": "#ffffff",
        "on-tertiary": "#ffffff",
        "on-error-container": "#93000a",
        "inverse-on-surface": "#ffffff",
        "secondary-container": "#f4f4f5",
        "error": "#ba1a1a"
      },
      borderRadius: {
        "DEFAULT": "1rem",
        "lg": "2rem",
        "xl": "3rem",
        "full": "9999px"
      },
      spacing: {
        "container-max-width": "1280px",
        "section-gap": "80px",
        "gutter": "24px",
        "margin-desktop": "48px",
        "margin-mobile": "12px",
        "unit": "8px"
      },
      fontFamily: {
        "chibi": ["var(--font-chibi)", "var(--font-fredoka)", "cursive"],
        "bubble": ["var(--font-fredoka)", "cursive"],
        "poppins": ["var(--font-poppins)", "Poppins", "sans-serif"],
        "body-md": ["var(--font-poppins)", "Poppins", "sans-serif"],
        "label-sm": ["var(--font-poppins)", "Poppins", "sans-serif"],
        "display-lg": ["var(--font-fredoka)", "cursive"],
        "display-lg-mobile": ["var(--font-fredoka)", "cursive"],
        "headline-md": ["var(--font-fredoka)", "cursive"],
        "body-lg": ["var(--font-poppins)", "Poppins", "sans-serif"],
        "label-lg": ["var(--font-poppins)", "Poppins", "sans-serif"],
        "headline-lg": ["var(--font-fredoka)", "cursive"]
      },
      fontSize: {
        "body-md": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
        "label-sm": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "500" }],
        "display-lg": ["38px", { "lineHeight": "46px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
        "display-lg-mobile": ["28px", { "lineHeight": "34px", "letterSpacing": "-0.01em", "fontWeight": "700" }],
        "headline-md": ["20px", { "lineHeight": "28px", "fontWeight": "600" }],
        "body-lg": ["20px", { "lineHeight": "30px", "fontWeight": "400" }],
        "label-lg": ["16px", { "lineHeight": "24px", "letterSpacing": "0.02em", "fontWeight": "600" }],
        "headline-lg": ["30px", { "lineHeight": "38px", "fontWeight": "600" }]
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      },
      animation: {
        marquee: 'marquee 25s linear infinite',
      }
    },
  },
  plugins: [
    typography,
  ],
};
export default config;
