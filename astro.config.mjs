import { fileURLToPath } from "node:url";

import node from "@astrojs/node";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

const site = "https://getfriction.dev";

export default defineConfig({
  site,
  session: false,
  output: "server",
  adapter: node({
    mode: "standalone",
  }),
  integrations: [
    sitemap({
      customPages: [`${site}/`],
    }),
  ],
  vite: {
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
  },
});
