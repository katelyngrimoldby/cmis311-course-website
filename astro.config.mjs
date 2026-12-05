// @ts-check
import { defineConfig, fontProviders } from "astro/config";

// https://astro.build/config
export default defineConfig({
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Source Sans 3",
      cssVariable: "--font-source",
      weights: [400, 500, 600, 700],
    },
  ],
  site: "https://cmis311.katelyngrimoldby.com"
});
