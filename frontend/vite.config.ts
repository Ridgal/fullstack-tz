import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const src = path.resolve(__dirname, './src')

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '~': src,
      app: path.resolve(src, 'app'),
      entities: path.resolve(src, 'entities'),
      features: path.resolve(src, 'features'),
      pages: path.resolve(src, 'pages'),
      shared: path.resolve(src, 'shared'),
      widgets: path.resolve(src, 'widgets'),
      store: path.resolve(src, 'store'),
      libs: path.resolve(src, 'libs'),
    },
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
        rewrite: (requestPath) => requestPath.replace(/^\/api/, ''),
      },
    },
  },
})
