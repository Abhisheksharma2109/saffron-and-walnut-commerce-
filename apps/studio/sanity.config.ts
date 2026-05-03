import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemas";

export default defineConfig({
  name: "saffron_walnut_studio",
  title: "Saffron & Walnut",
  projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? "replace-me",
  dataset: process.env.SANITY_STUDIO_DATASET ?? "production",
  plugins: [structureTool(), visionTool()],
  schema: {
    types: schemaTypes
  }
});
