/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Poppins", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      colors: {
        void: "rgb(8 6 6 / <alpha-value>)",
        ink: "rgb(22 12 12 / <alpha-value>)",
        muted: "rgb(209 213 219 / <alpha-value>)",
        brandred: "rgb(185 28 28 / <alpha-value>)",
        brandrose: "rgb(251 113 133 / <alpha-value>)",
        ember: "rgb(254 202 202 / <alpha-value>)",
        charcoal: "#16161c",
        panel: "#1c1c22",
        mint: "rgb(0 255 153 / <alpha-value>)",
      },
      keyframes: {
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        pulseMint: {
          "0%, 100%": { opacity: "0.5", filter: "drop-shadow(0 0 6px rgb(0 255 153 / 0.4))" },
          "50%": { opacity: "1", filter: "drop-shadow(0 0 14px rgb(0 255 153 / 0.65))" },
        },
      },
      animation: {
        "spin-slow": "spin-slow 22s linear infinite",
        "pulse-mint": "pulseMint 3s ease-in-out infinite",
      },
      boxShadow: {
        glow: "0 0 40px rgba(0, 255, 153, 0.24), 0 0 80px rgba(0, 255, 153, 0.14)",
        "glow-sm":
          "0 0 24px rgba(0, 255, 153, 0.24), 0 0 48px rgba(0, 255, 153, 0.12)",
        "glass-card":
          "0 32px 64px -16px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(255,255,255,0.06), inset 0 1px 0 0 rgba(255, 255, 255, 0.12), inset 0 -100px 120px -60px rgba(0, 255, 153, 0.14)",
        "glass-card-hover":
          "0 44px 88px -20px rgba(0, 0, 0, 0.78), 0 0 0 1px rgba(0,255,153,0.2), 0 0 56px rgba(0, 255, 153, 0.18), inset 0 1px 0 0 rgba(255, 255, 255, 0.16), inset 0 -100px 120px -60px rgba(0, 255, 153, 0.18)",
        "nav-cta":
          "0 10px 28px rgba(0,0,0,0.5), 0 0 24px rgba(0, 255, 153, 0.28)",
        "mint-glow": "0 0 32px rgba(0, 255, 153, 0.35), 0 0 64px rgba(0, 255, 153, 0.12)",
      },
    },
  },
  plugins: [],
};
