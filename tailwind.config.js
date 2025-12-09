/** @type {import('tailwindcss').Config} */
module.exports = {
  // 注意：这里包含了 app 和 components 目录
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
};