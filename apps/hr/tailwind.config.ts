import type { Config } from "tailwindcss";

// ✅ لو عندك preset في البكيج المشترك (كما عملنا قبلًا)
import preset from "../../packages/theme/src/tailwind-preset";

const config: Config = {
  darkMode: ["class", '[data-theme="dark"]'],
  presets: [preset], // ← نفس الـ preset المستخدم في main-app

  // ✅ مهم جدًا: Tailwind لازم يـscan كل الملفات اللي فيها JSX/TSX
  // بما فيهم الـ shared components
  content: [
    "./app/**/*.{ts,tsx,js,jsx,mdx}",
    "./components/**/*.{ts,tsx,js,jsx,mdx}",
    "../../packages/ui/src/**/*.{ts,tsx,js,jsx,mdx}",
  ],

  plugins: [require("tailwindcss-animate"), require("@tailwindcss/forms")],
};
export default config;
