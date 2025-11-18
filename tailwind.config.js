/**
 * Tailwind CSS configuration for the Youssef Personal Dashboard.  
 * The content paths tell Tailwind where to look for class names so it
 * can tree‑shake unused styles. Adjust these paths if you add more
 * files or folders. Dark mode is class based so the user can toggle it.
 */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  darkMode: 'class',
  theme: {
    extend: {}
  },
  plugins: []
};