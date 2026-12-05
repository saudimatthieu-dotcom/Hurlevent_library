import { defineConfig, isDev } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { frFRLocale } from "@sanity/locale-fr-fr";
import { colorInput } from "@sanity/color-input";
import { schemaTypes } from "./schemaTypes";
import { structure, SINGLETON_TYPES } from "./structure";

const projectId = process.env.SANITY_STUDIO_PROJECT_ID;
if (!projectId) {
  throw new Error("SANITY_STUDIO_PROJECT_ID is missing: copy studio/.env.example to studio/.env and fill it in");
}

// Actions a singleton keeps: no "delete" or "duplicate", there must always be exactly one
const SINGLETON_ACTIONS = new Set(["publish", "discardChanges", "restore"]);

export default defineConfig({
  name: "default",
  title: "Librairie hurlevent",

  projectId,
  dataset: process.env.SANITY_STUDIO_DATASET ?? "production",

  plugins: [
    structureTool({ structure }),
    // The Studio's menus and buttons in French
    frFRLocale(),
    // Adds the "color" field type (a colour picker) used for the site's colours in "Infos de la librairie"
    colorInput(),
    // Vision = a playground to try GROQ queries. Only on your machine (`npm run dev`), not in the booksellers' Studio
    ...(isDev ? [visionTool()] : []),
  ],

  schema: {
    types: schemaTypes,
  },

  document: {
    // Hides "Infos de la librairie" from the "Créer" menus.
    // Not done with schema.templates: removing the template would also remove the initial values (hours, texts)
    newDocumentOptions: (options) => options.filter(({ templateId }) => !SINGLETON_TYPES.has(templateId)),
    actions: (actions, { schemaType }) =>
      SINGLETON_TYPES.has(schemaType)
        ? actions.filter(({ action }) => action !== undefined && SINGLETON_ACTIONS.has(action))
        : actions,
  },
});
