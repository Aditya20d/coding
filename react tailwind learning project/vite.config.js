import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'

// Vite is the build tool and dev server. This config file is how you
// customize its behaviour. Think of it as your webpack.config.js replacement
// — but dramatically simpler and faster.

export default defineConfig({
  plugins: [
    // The official React plugin enables JSX transform (no need to import
    // React in every file) and enables React Fast Refresh in development,
    // so component state is preserved across hot module replacement.
    react(),

    // Tailwind CSS v4 ships as a Vite plugin instead of a PostCSS plugin.
    // This is faster because Tailwind can participate directly in Vite's
    // module graph instead of going through a separate PostCSS pipeline.
    tailwindcss(),
  ],

  resolve: {
    alias: {
      // '@' maps to './src'. This lets you write:
      //   import Button from '@/components/ui/Button'
      // instead of:
      //   import Button from '../../components/ui/Button'
      //
      // Why this matters: relative paths break when you move files.
      // Absolute-style aliases are refactor-safe.
      '@': resolve(__dirname, './src'),
    },
  },

  server: {
    // Port 3000 is conventional for React apps. It avoids collisions
    // with other common dev servers running on 5173 (Vite default).
    port: 3000,

    // Opens the browser automatically when you run `npm run dev`.
    open: true,
  },

  build: {
    // Output directory. 'dist' is the universal convention.
    outDir: 'dist',

    // Generates source maps for production. Useful for error monitoring
    // tools like Sentry. In a private project this is safe to keep on.
    sourcemap: true,

    rollupOptions: {
      output: {
        // Manual chunk splitting separates vendor code (React, Router)
        // from your application code. This means users don't need to
        // re-download React when you ship a new feature — only the
        // changed chunk is re-fetched.
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
        },
      },
    },
  },
})
