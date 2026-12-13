import { defineConfig } from "astro/config";

import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
    site: 'https://samhermes.com',

    markdown: {
        shikiConfig: {
            theme: 'houston',
        },
    },

    integrations: [sitemap()],
});