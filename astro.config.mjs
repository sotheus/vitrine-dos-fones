import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import compress from "@playform/compress";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import AutoImport from "astro-auto-import";
import icon from "astro-icon";

export default defineConfig({
  site: "https://vitrine-dos-fones-painel.pages.dev",
  markdown: { shikiConfig: { theme: "dracula", wrap: true } },
  integrations: [
    AutoImport({ imports: ["@components/Admonition/Admonition.astro"] }),
    mdx(),
    icon({ include: { tabler: ["bulb","alert-triangle","flame","info-circle","arrow-narrow-left","arrow-narrow-right","menu-2","x","chevron-down","category","calendar-event"] } }),
    sitemap(),
    compress({ HTML: true, JavaScript: true, CSS: false, Image: false, SVG: false }),
  ],
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
