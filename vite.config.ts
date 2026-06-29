import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "./",  // emit relative asset paths so it works at any subpath (e.g. /studio-ms/)
  server: {
    port: 8093,
    host: true,
  },
  build: {
    target: "es2020",
  },
});
