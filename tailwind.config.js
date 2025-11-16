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
      'litebox-cyan': '#00d4ff',
      'litebox-purple': '#8b6bb7',
      'litebox-purple-light': '#a78bca',
      'litebox-purple-dark': '#6b4c9a',
      'litebox-blue': '#4a5f9d',
      'litebox-gray': '#8C8C8C',
      'white': '#FFFFFF',
      'black': '#000000',
    },
    fontFamily: {
      sans: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
    },
    backgroundImage: {
      'gradient-purple': 'linear-gradient(to bottom right, #8b6bb7, #a78bca)',
      'gradient-hero': 'linear-gradient(to bottom right, #6b4c9a, #4a5f9d)',
    },
  },
};
export const plugins = [];
