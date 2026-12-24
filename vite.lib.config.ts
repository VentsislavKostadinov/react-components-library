import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const externals = [
    'react',
    'react-dom',
    'react/jsx-runtime',
    /^react-bootstrap(\/|$)/,
    /^@mui\//,
    /^@emotion\//,
]

export default defineConfig({
    plugins: [react()],
    build: {
        lib: {
            entry: 'src/index.ts',
            formats: ['es'],
            fileName: 'index',
        },
        rollupOptions: { external: externals },
        emptyOutDir: true,
    },
})
