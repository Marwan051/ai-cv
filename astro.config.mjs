//@ts-check
import { defineConfig } from "astro/config";

import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
  security: {
    csp: {
      scriptDirective: {
        resources: ["'self'"],
      },
    },
  },

  adapter: cloudflare(),
});
