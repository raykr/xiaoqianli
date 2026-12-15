// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: process.env.GITHUB_REPOSITORY_OWNER
    ? `https://${process.env.GITHUB_REPOSITORY_OWNER.toLowerCase()}.github.io`
    : "http://127.0.0.1:4331",
  devToolbar: { enabled: false },
  build: {
    inlineStylesheets: "always",
  },
  integrations: [sitemap({ filter: (url) => !new URL(url).pathname.startsWith("/preview/") })],
  vite: {
    plugins: [tailwindcss()],
  },
});
