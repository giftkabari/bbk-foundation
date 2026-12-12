import { resolve } from 'path'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/bbk-foundation/',
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        volunteer: resolve(__dirname, 'volunteer.html'),
        projects: resolve(__dirname, 'projects.html'),
        donate: resolve(__dirname, 'donate.html'),
        impact: resolve(__dirname, 'impact.html'),
        contact: resolve(__dirname, 'contact.html'),
      },
    },
  },
})


