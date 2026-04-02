import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    port: 5173,

    // Prevent "Blocked request. This host is not allowed."
    allowedHosts: ["swanforge.home.arpa", "10.200.20.100", "localhost"],

    // Recommended: proxy GraphQL so browser never talks to :4000 directly
    proxy: {
      "/graphql": {
        target: "http://localhost:4000",
        changeOrigin: true,
        secure: false,
      },

      // Legacy dev proxy (keep ONLY if you still directly call USDA from browser)
      // "/fdc": {
      //   target: "https://api.nal.usda.gov/fdc",
      //   changeOrigin: true,
      //   rewrite: (path) => path.replace(/^\/fdc/, ""),
      // },
    },
  },
});
