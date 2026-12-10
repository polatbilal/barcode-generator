import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // polat.dev palette; values live in globals.css per theme (dark / light)
      colors: {
        pd: {
          bg: "rgb(var(--pd-bg) / <alpha-value>)",
          bar: "rgb(var(--pd-bar) / <alpha-value>)",
          win: "rgb(var(--pd-win) / <alpha-value>)",
          side: "rgb(var(--pd-side) / <alpha-value>)",
          field: "rgb(var(--pd-field) / <alpha-value>)",
          hov: "rgb(var(--pd-hov) / <alpha-value>)",
          sel: "rgb(var(--pd-sel) / <alpha-value>)",
          text: "rgb(var(--pd-text) / <alpha-value>)",
          hi: "rgb(var(--pd-hi) / <alpha-value>)",
          muted: "rgb(var(--pd-muted) / <alpha-value>)",
          dim: "rgb(var(--pd-dim) / <alpha-value>)",
          line: "rgb(var(--pd-line) / <alpha-value>)",
          line2: "rgb(var(--pd-line2) / <alpha-value>)",
          accent: "rgb(var(--pd-accent) / <alpha-value>)",
          accent2: "rgb(var(--pd-accent2) / <alpha-value>)",
          ink: "rgb(var(--pd-ink) / <alpha-value>)",
          amber: "rgb(var(--pd-amber) / <alpha-value>)",
          rose: "rgb(var(--pd-rose) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: ["-apple-system", "BlinkMacSystemFont", "Inter", "Segoe UI", "Roboto", "sans-serif"],
        mono: ["ui-monospace", "SF Mono", "JetBrains Mono", "Menlo", "Consolas", "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;
