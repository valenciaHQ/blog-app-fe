/**
 * @format
 * @type {import('tailwindcss').Config}
 */

export const content = [
  "./pages/**/*.{js,ts,jsx,tsx,mdx}",
  "./components/**/*.{js,ts,jsx,tsx,mdx}",
  "./app/**/*.{js,ts,jsx,tsx,mdx}",
];
export const theme = {
  extend: {
    colors: {
      'litebox-green': '#D8F34E',
      'white': '#FFFFFF',
      'black': '#000000',
    },
    fontFamily: {
      sans: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
    },
  },
};
export const plugins = [];
