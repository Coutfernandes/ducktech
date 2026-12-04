import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // GitHub Pages publica o site em https://USUARIO.github.io/NOME-DO-REPO/
  // (dentro de uma subpasta). Com base './' todos os caminhos do build ficam
  // relativos, então funciona em qualquer subpasta, sem depender do nome do repo.
  base: './',
  plugins: [tailwindcss()],
})
