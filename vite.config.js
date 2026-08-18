import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/ur/',
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        services: resolve(__dirname, 'services.html'),
        atelier: resolve(__dirname, 'atelier.html'),
        contact: resolve(__dirname, 'contact.html'),
      },
    },
  },
})
