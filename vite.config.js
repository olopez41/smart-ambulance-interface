import { defineConfig } from 'vite';

// Vite configuration
export default defineConfig({
    server: {
        port: 5173
    },
    build: {
        outDir: 'dist'
    }
});