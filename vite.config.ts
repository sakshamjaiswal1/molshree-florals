import path from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "."),
      "next/link": path.resolve(__dirname, "src/shims/link.tsx"),
      "next/image": path.resolve(__dirname, "src/shims/image.tsx"),
      "next/navigation": path.resolve(__dirname, "src/shims/navigation.tsx"),
    },
  },
  server: {
    host: "0.0.0.0",
    port: 3847,
  },
  preview: {
    host: "0.0.0.0",
    port: 3847,
  },
})
