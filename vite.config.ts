import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    sourcemap: true,
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/three/examples/jsm/exporters/')) {
            return undefined;
          }
          if (id.includes('/node_modules/three/build/')) {
            return 'three-core';
          }
          if (
            id.includes('/node_modules/react/') ||
            id.includes('/node_modules/react-dom/') ||
            id.includes('/node_modules/scheduler/')
          ) {
            return 'react-vendor';
          }
          if (
            id.includes('/node_modules/@react-three/') ||
            id.includes('/node_modules/three-stdlib/') ||
            id.includes('/node_modules/camera-controls/') ||
            id.includes('/node_modules/troika-') ||
            id.includes('/node_modules/webgl-sdf-generator/') ||
            id.includes('/node_modules/bidi-js/')
          ) {
            return 'r3f-drei';
          }
          if (id.includes('/node_modules/lucide-react/') || id.includes('/node_modules/zustand/')) {
            return 'ui-vendor';
          }
          return undefined;
        },
      },
    },
  },
  server: { host: '0.0.0.0', port: 5175, strictPort: true },
  preview: { host: '0.0.0.0', port: 4175, strictPort: true },
});
