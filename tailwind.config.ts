import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#0B0C10",
        obsidianLight: "#1F2833",
        goldPlated: "#D4AF37",
        goldLight: "#F3E5AB",
        marbleWhite: "#FDFDFD",
      },
      backgroundImage: {
        'marble-texture': "url('/assets/hd-marble.jpg')",
        'gold-gradient': "linear-gradient(135deg, #D4AF37 0%, #8A5A19 100%)",
      }
    },
  },
  plugins: [],
};
export default config;
