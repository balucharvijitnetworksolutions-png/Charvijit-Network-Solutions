import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      // One HTML file per page.
      input: [
        'index.html',
        'about/index.html',
        'services/index.html',
        'how-it-works/index.html',
        'faqs/index.html',
        'contact/index.html',
      ],
    },
  },
})
