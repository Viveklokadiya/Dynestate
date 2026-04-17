/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        "primary-fixed-dim": "#b4c6f4",
        "secondary-container": "#beead1",
        "inverse-surface": "#2e3132",
        "on-secondary-fixed-variant": "#274e3d",
        "outline-variant": "#c5c6cf",
        "on-tertiary": "#ffffff",
        "surface": "#f8f9fa",
        "on-background": "#191c1d",
        "on-surface-variant": "#44464e",
        "primary-fixed": "#d9e2ff",
        "surface-container-lowest": "#ffffff",
        "on-tertiary-container": "#a5833f",
        "outline": "#75777f",
        "on-primary-fixed-variant": "#34466d",
        "on-tertiary-fixed": "#261900",
        "error-container": "#ffdad6",
        "surface-container": "#edeeef",
        "on-secondary-container": "#436b58",
        "tertiary-fixed-dim": "#e9c176",
        "tertiary-fixed": "#ffdea5",
        "primary": "#00081e",
        "surface-container-highest": "#e1e3e4",
        "surface-tint": "#4c5e86",
        "on-primary-container": "#7687b2",
        "error": "#ba1a1a",
        "surface-dim": "#d9dadb",
        "secondary-fixed": "#c1ecd4",
        "secondary": "#3f6653",
        "on-error": "#ffffff",
        "surface-container-high": "#e7e8e9",
        "on-primary-fixed": "#041a3f",
        "on-surface": "#191c1d",
        "inverse-primary": "#b4c6f4",
        "on-primary": "#ffffff",
        "inverse-on-surface": "#f0f1f2",
        "secondary-fixed-dim": "#a5d0b9",
        "background": "#f8f9fa",
        "surface-bright": "#f8f9fa",
        "on-secondary-fixed": "#002114",
        "surface-container-low": "#f3f4f5",
        "surface-variant": "#e1e3e4",
        "tertiary": "#0f0800",
        "on-secondary": "#ffffff",
        "on-error-container": "#93000a",
        "on-tertiary-fixed-variant": "#5d4201",
        "primary-container": "#0a1f44",
        "tertiary-container": "#2d1e00"
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px"
      },
      fontFamily: {
        headline: ["Manrope", "sans-serif"],
        body: ["Inter", "sans-serif"],
        label: ["Inter", "sans-serif"]
      }
    }
  },
  plugins: []
};
