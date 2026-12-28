// Capítulo 4 · El build de producción › Despliegue en servidores y plataformas
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/mi-repo/',
})
