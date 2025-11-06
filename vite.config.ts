<<<<<<< HEAD
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
=======
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
>>>>>>> ca7d355 (new from Rathana)

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
<<<<<<< HEAD
})
=======
  server: {
    host: true, // Optional: makes the server accessible on your network
    allowedHosts: ["misteams.com"],
    proxy: {
      "/oauth": {
        target: "http://localhost:25010",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
>>>>>>> ca7d355 (new from Rathana)
