import { defineField, defineType } from "sanity";

// Replaces the Prisma model Event and the "Rencontres" admin tab.
// Same fields, so the frontend's ShopEvent type barely changes; the photo is new.
export const event = defineType({
  name: "event",
  title: "Rencontre",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Titre",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "date",
      title: "Date",
      // "date" (not "datetime") is stored as "2026-12-05": no time zone can shift the day, as in Prisma
      type: "date",
      options: { dateFormat: "DD/MM/YYYY" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "time",
      title: "Heure",
      type: "string",
      placeholder: "19h00",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "image",
      title: "Photo ou affiche",
      type: "image",
      // hotspot lets the bookseller choose which part of the photo stays visible when it is cropped
      options: { hotspot: true },
    }),
  ],
  orderings: [
    { title: "Date (plus récentes d’abord)", name: "dateDesc", by: [{ field: "date", direction: "desc" }] },
  ],
  // What the lists in the Studio show for each event
  preview: {
    select: { title: "title", date: "date", time: "time", media: "image" },
    prepare({ title, date, time, media }) {
      const day = date ? new Date(date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }) : "";
      return { title, subtitle: [day, time].filter(Boolean).join(" · "), media };
    },
  },
});
