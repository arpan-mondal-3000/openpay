/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/app/**/*.{js,jsx,ts,tsx}", "./src/components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#5F259F",
        secondary: "#7B3FC6",
        background: "#F5F3F8",
        surface: "#FFFFFF",
        textPrimary: "#24212A",
        textSecondary: "#77727F",
        success: "#168B55",
      },
    },
  },
  plugins: [],
}