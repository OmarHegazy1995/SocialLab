
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ✅ لازم تضيف السطر ده
export default defineConfig({
 base: '/SocialLab/', // <-- اسم الريبو بالضبط
  plugins: [react()],
})
