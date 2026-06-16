import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        "bg-secondary": "var(--bg-secondary)",
        surface: "var(--surface)",
        "surface-hover": "var(--surface-hover)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        accent: "var(--accent)",
        accent2: "var(--accent2)",
        accent3: "var(--accent3)",
        line: "var(--line)",
        tint: "var(--tint)",
        glow: "var(--glow)",
      },
      boxShadow: {
        quiet: "0 1px 4px rgba(44, 36, 23, 0.06)",
        lift: "0 8px 24px rgba(44, 36, 23, 0.1)",
        glow: "0 0 20px rgba(193, 120, 57, 0.12)",
        "glow-strong":
          "0 0 40px rgba(193, 120, 57, 0.18), 0 0 80px rgba(212, 152, 60, 0.08)",
        "glow-accent":
          "0 0 30px rgba(193, 120, 57, 0.15), 0 0 60px rgba(212, 152, 60, 0.08)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
