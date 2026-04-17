/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        /* ── Core brand ── */
        primary:          "#0d9488",   /* teal-600 */
        "primary-light":  "#14b8a6",   /* teal-500 */
        "primary-dark":   "#0f766e",   /* teal-700 */
        "primary-soft":   "#ccfbf1",   /* teal-100 */
        "primary-mid":    "#99f6e4",   /* teal-200 */

        accent:           "#f97316",   /* orange-500 */
        "accent-soft":    "#ffedd5",   /* orange-100 */
        "accent-dark":    "#ea580c",   /* orange-600 */

        sky:              "#0ea5e9",   /* sky-500 */
        "sky-soft":       "#e0f2fe",   /* sky-100 */

        emerald:          "#10b981",   /* emerald-500 */
        "emerald-soft":   "#d1fae5",   /* emerald-100 */

        amber:            "#f59e0b",   /* amber-500 */
        "amber-soft":     "#fef3c7",   /* amber-100 */

        rose:             "#f43f5e",   /* rose-500 */
        "rose-soft":      "#ffe4e6",   /* rose-100 */

        violet:           "#7c3aed",
        "violet-soft":    "#ede9fe",

        /* ── Surfaces ── */
        surface:          "#f8fafc",   /* slate-50 */
        "surface-1":      "#ffffff",
        "surface-2":      "#f1f5f9",   /* slate-100 */
        "surface-3":      "#e2e8f0",   /* slate-200 */
        "surface-card":   "#ffffff",

        /* ── Text ── */
        "on-surface":         "#0f172a",   /* slate-900 */
        "on-surface-mid":     "#334155",   /* slate-700 */
        "on-surface-muted":   "#64748b",   /* slate-500 */
        "on-surface-dim":     "#94a3b8",   /* slate-400 */

        /* ── Borders ── */
        border:               "#e2e8f0",   /* slate-200 */
        "border-mid":         "#cbd5e1",   /* slate-300 */
        "border-accent":      "#99f6e4",   /* teal-200 */

        /* ── Legacy compat used in existing hooks/pages ── */
        secondary:              "#0d9488",
        "on-secondary":         "#fff",
        "surface-container":    "#f1f5f9",
        "surface-container-low":"#f8fafc",
        "outline-variant":      "#e2e8f0",
        "on-surface-variant":   "#64748b",
        error:                  "#f43f5e",
        "error-container":      "#ffe4e6",
        "on-error-container":   "#9f1239",
        background:             "#f8fafc"
      },
      fontFamily: {
        headline: ["Inter", "system-ui", "sans-serif"],
        body:     ["Inter", "system-ui", "sans-serif"],
        label:    ["Inter", "system-ui", "sans-serif"]
      },
      borderRadius: {
        DEFAULT: "0.375rem",
        lg:  "0.75rem",
        xl:  "1rem",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
        full: "9999px"
      },
      boxShadow: {
        "card":       "0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)",
        "card-hover": "0 10px 28px rgba(0,0,0,0.10), 0 4px 10px rgba(0,0,0,0.07)",
        "glow-teal":  "0 4px 16px rgba(13,148,136,0.30)",
        "glow-orange":"0 4px 16px rgba(249,115,22,0.30)",
        "modal":      "0 20px 60px rgba(0,0,0,0.18), 0 4px 16px rgba(0,0,0,0.10)"
      },
      animation: {
        "fade-up":   "fadeUp 0.4s ease both",
        "fade-in":   "fadeIn 0.3s ease both",
        "slide-in":  "slideIn 0.35s cubic-bezier(0.34,1.56,0.64,1) both"
      },
      keyframes: {
        fadeUp:   { "0%": { opacity: 0, transform: "translateY(12px)" }, "100%": { opacity: 1, transform: "translateY(0)" } },
        fadeIn:   { "0%": { opacity: 0 }, "100%": { opacity: 1 } },
        slideIn:  { "0%": { opacity: 0, transform: "translateX(-8px)" }, "100%": { opacity: 1, transform: "translateX(0)" } }
      }
    }
  },
  plugins: []
};
