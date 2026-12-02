import { defineField, defineType } from "sanity";

// One bookseller of the shop, shown in the "Les libraires" section of the home page
export const bookseller = defineType({
  name: "bookseller",
  title: "Libraire",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Prénom (et nom)",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "role",
      title: "Rôle ou rayon",
      type: "object",
      description: "Facultatif. Ex. « Fondatrice », « Rayon jeunesse et BD ».",
      fields: [
        defineField({ name: "fr", title: "Français", type: "string" }),
        defineField({ name: "en", title: "English", type: "string" }),
      ],
    }),
    defineField({
      name: "photo",
      title: "Portrait",
      type: "image",
      description: "Format portrait (vertical). Recadrez avec le point central sur le visage.",
      options: { hotspot: true },
    }),
    defineField({
      name: "bio",
      title: "Présentation",
      type: "localeText",
      description: "Quelques lignes : son parcours, ce qu’elle ou il aime lire, un livre qu’elle ou il conseille.",
    }),
    defineField({
      name: "order",
      title: "Ordre d’affichage",
      type: "number",
      description: "1 = en premier. Les libraires sans numéro passent à la fin.",
      validation: (rule) => rule.integer().min(1),
    }),
  ],
  orderings: [{ title: "Ordre d’affichage", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: {
    select: { title: "name", subtitle: "role.fr", media: "photo" },
  },
});
