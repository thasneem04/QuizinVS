export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"]
      },
      colors: {
        arena: {
          bg: "#0B1220",
          panel: "#111827",
          card: "#1E293B",
          nav: "#0F172A",
          blue: "#3B82F6",
          accent: "#60A5FA",
          success: "#22C55E",
          danger: "#EF4444",
          warning: "#F59E0B",
          purple: "#8B5CF6",
          muted: "#CBD5E1"
        }
      },
      boxShadow: {
        glow: "0 0 34px rgba(59, 130, 246, 0.28)",
        greenGlow: "0 0 28px rgba(34, 197, 94, 0.32)",
        redGlow: "0 0 28px rgba(239, 68, 68, 0.32)"
      }
    }
  },
  plugins: []
};
