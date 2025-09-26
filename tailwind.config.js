/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    // Lock down the available color tokens site-wide
    colors: {
      transparent: "transparent",
      current: "currentColor",

      // Glacial Water & Ice Palette
      // brand: baby blue (ice); accent: aqua/teal; navy: deep arctic blue; neutrals: cool grays and icy whites
      brand: {
        DEFAULT: "#66CAFF", // Ice Blue
        50: "#F0FAFF",
        100: "#E1F5FF",
        200: "#C3EBFF",
        300: "#A4E0FF",
        400: "#85D5FF",
        500: "#66CAFF",
        600: "#42B5F5",
        700: "#2C8EC9",
        800: "#1F6B99",
        900: "#154B6E",
      },
      accent: {
        DEFAULT: "#5FDDE3", // Aqua/Teal
        50: "#EDFCFD",
        100: "#D5F8FA",
        200: "#AEEFF5",
        300: "#86E6EC",
        400: "#5FDDE3",
        500: "#3FD0D7",
        600: "#25B2B9",
        700: "#1C8F95",
        800: "#176E74",
        900: "#124E53",
      },
      navy: {
        DEFAULT: "#0B2447", // Deep Arctic Navy
        700: "#0B2447",
        800: "#081B35",
        900: "#061226",
      },
      // Status colors
      danger: {
        DEFAULT: "#EF4444", // red-500 baseline
        50: "#FEF2F2",
        100: "#FEE2E2",
        200: "#FECACA",
        300: "#FCA5A5",
        400: "#F87171",
        500: "#EF4444",
        600: "#DC2626",
        700: "#B91C1C",
        800: "#991B1B",
        900: "#7F1D1D",
      },
      // Neutrals (cool)
      "neutral-dark": "#1F2530",      // cool charcoal
      "neutral-text": "#2A3442",      // cool body gray
      "neutral-light": "#F3F7FB",     // icy light
      "neutral-surface": "#F8FBFF",   // ice surface
      "neutral-contrast": "#FFFFFF",  // on dark/brand/navy
    },
    extend: {
      fontFamily: {
        heading: ["Clash Display", "Space Grotesk", "system-ui", "sans-serif"],
        body: ["Satoshi", "Inter", "system-ui", "sans-serif"],
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        checkmark: {
          "0%": { transform: "scale(0)" },
          "50%": { transform: "scale(1.2)" },
          "100%": { transform: "scale(1)" },
        },
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in forwards",
        checkmark: "checkmark 0.5s ease-out forwards",
      },
    },
  },
  plugins: [],
};
