import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ink: '#090d0a', neon: '#00aeef', accent: '#ff4b21', paper: '#f6f7f8' }, fontFamily: { sans: ['Inter', 'Arial', 'sans-serif'], display: ['Arial Black', 'Impact', 'Inter', 'sans-serif'] } } }, plugins: [] };
export default config;
