import { defineConfig } from 'vite';

// Vite configuration
export default defineConfig({
    //Adding deployment stuff
    base: '/smart-ambulance-interface',
    server: {
        port: 5173
    },
    build: {
        outDir: 'dist'
    }
});