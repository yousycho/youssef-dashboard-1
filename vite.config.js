import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration. This file configures the React plugin
// and exposes the development server on localhost:5173 by default.
// Tailwind CSS is configured via postcss and tailwind.config.js.

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173
  }
});