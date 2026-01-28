import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (id.includes('node_modules')) {
            if (id.includes('react')) {
              return 'vendor-react'
            }
            return 'vendor'
          }
        },
      },
    },
    chunkSizeWarningLimit: 1000,
    sourcemap: false,
    outDir: 'dist',
    emptyOutDir: true,
    reportCompressedSize: true,
  },
  server: {
    port: 5173,
    open: false,
  },
  optimizeDeps: {
    include: ['react', 'react-dom'],
  },
})
