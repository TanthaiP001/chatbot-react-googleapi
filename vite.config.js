import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    'process.env.VITE_GOOGLE_API_KEY': JSON.stringify('AIzaSyCH3Pc1vcD-TqFcJDluoMF6stazFIEQVDc')
  }
})
