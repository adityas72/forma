import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FAF9F6",
        charcoal: "#1A1A2E",
        rose: "#E8A598",
        coral: "#F4845F",
        ink: "#141414",
        sand: "#EFE7DD",
        mist: "#F3EEE8"
      },
      boxShadow: {
        soft: "0 24px 60px rgba(26, 26, 46, 0.12)",
        panel: "0 14px 40px rgba(17, 17, 17, 0.08)"
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        sans: ["DM Sans", "sans-serif"]
      },
      backgroundImage: {
        "hero-wash": "radial-gradient(circle at top left, rgba(244, 132, 95, 0.18), transparent 34%), radial-gradient(circle at 80% 20%, rgba(232, 165, 152, 0.24), transparent 25%), linear-gradient(180deg, rgba(255,255,255,0.8), rgba(250,249,246,1))"
      }
    }
  },
  plugins: []
} satisfies Config;
