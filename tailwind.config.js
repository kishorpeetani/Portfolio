export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050505",
        surface: "#0B0B0B",
        line: "rgba(255,255,255,0.08)",
        muted: "#A0A0A0",
        accent: "#FF6B00",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Satoshi", "Clash Display", "Inter", "ui-sans-serif", "system-ui"],
      },
      boxShadow: {
        soft: "0 24px 80px rgba(0,0,0,0.28)",
        orange: "0 18px 45px rgba(255,107,0,0.16)",
      },
    },
  },
  plugins: [],
};
