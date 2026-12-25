import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
export default defineConfig({
  plugins: [react()],
  assetsInclude: ['**/*.JPG'],
  resolve: { alias: { '@': path.resolve(__dirname, './src'), '@details': path.resolve(__dirname, './details.json') } },
})
