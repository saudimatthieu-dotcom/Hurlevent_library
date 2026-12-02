import { defineCliConfig } from "sanity/cli";

// Used by the `sanity` commands (dev, build, deploy, dataset…), not by the Studio in the browser
export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID,
    dataset: process.env.SANITY_STUDIO_DATASET ?? "production",
  },
});
