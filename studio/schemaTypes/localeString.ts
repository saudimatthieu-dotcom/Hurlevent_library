import { defineField, defineType } from "sanity";

// The site is in French and English, so every text the booksellers write has one field per language.
// These two are "object" types: not documents of their own, but reusable blocks of fields inside one.
// French is required; English is optional and the site falls back to French when it is empty.

export const localeString = defineType({
  name: "localeString",
  title: "Texte court (FR / EN)",
  type: "object",
  fields: [
    defineField({ name: "fr", title: "Français", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "en", title: "English", type: "string" }),
  ],
});

export const localeText = defineType({
  name: "localeText",
  title: "Texte long (FR / EN)",
  type: "object",
  fields: [
    defineField({
      name: "fr",
      title: "Français",
      type: "text",
      rows: 8,
      description: "Laissez une ligne vide entre deux paragraphes.",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "en", title: "English", type: "text", rows: 8 }),
  ],
});
