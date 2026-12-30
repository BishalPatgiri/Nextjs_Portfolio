/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    // The whole site uses these six sizes and nothing else.
    fontSize: {
      small: ["0.9375rem", { lineHeight: "1.5" }],
      base: ["1.0625rem", { lineHeight: "1.6" }],
      lead: ["clamp(1.125rem, 0.4vw + 1rem, 1.3125rem)", { lineHeight: "1.5", letterSpacing: "-0.01em" }],
      heading: ["clamp(1.5rem, 1vw + 1.2rem, 2.125rem)", { lineHeight: "1.15", letterSpacing: "-0.025em" }],
      title: ["clamp(2.25rem, 3.2vw + 1rem, 4rem)", { lineHeight: "1.04", letterSpacing: "-0.04em" }],
      name: ["clamp(4.25rem, 11.4vw, 13rem)", { lineHeight: "0.9", letterSpacing: "-0.055em" }],
    },
    extend: {
      colors: {
        ground: token("ground"),
        raised: token("raised"),
        ink: token("ink"),
        soft: token("soft"),
        line: token("line"),
        mint: token("mint"),
        copper: token("copper"),
      },
      fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
