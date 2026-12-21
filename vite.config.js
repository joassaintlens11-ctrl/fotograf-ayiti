import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

import { cloudflare } from "@cloudflare/vite-plugin";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon-fotografayiti.png", "icon-512.png"],
      manifest: {
        name: "FotografAyiti",
        short_name: "FotografAyiti",
        description:
          "Répertoire des photographes haïtiens en Haïti et dans la diaspora.",
        lang: "fr",
        theme_color: "#090b0f",
        background_color: "#090b0f",
        display: "standalone",
        start_url: "/",
        icons: [
          {
            src: "/icon-512.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/icon-512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
    }),
    cloudflare(),
  ],
});
