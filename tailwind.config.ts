import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./config/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Karanlık premium palet — kurumsal renk sağlandığında accent güncellenir
        carbon: {
          950: "#0B0B0C", // ana arka plan
          900: "#121214", // ikincil arka plan
          850: "#18181B", // kart arka planı
          800: "#1F1F23", // yükseltilmiş yüzey
          700: "#2A2A30", // kenarlık / ayraç
        },
        bone: {
          DEFAULT: "#F4F2EE", // kırık beyaz — ana metin
          muted: "#A8A6A1", // ikincil metin
          faint: "#6E6C68", // sönük metin
        },
        accent: {
          DEFAULT: "#E63B2E", // kurumsal vurgu (placeholder — marka rengiyle değiştirilebilir)
          hover: "#FF4D3F",
          dim: "#B02C22",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "80rem", // 1280 px
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
