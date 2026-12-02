import { defineField, defineType } from "sanity";

// "10:00", "19:30"… the same format as frontend/data/openingHours.ts, so the site's code can stay the same
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

type OpeningDay = { open?: string; close?: string };

// One day of the week. Both fields empty = closed that day.
export const openingDay = defineType({
  name: "openingDay",
  title: "Jour",
  type: "object",
  options: { columns: 2 },
  fields: [
    defineField({
      name: "open",
      title: "Ouverture",
      type: "string",
      // No placeholder: a grey "10:00" in an empty field (Sunday) looked like a real opening time
      validation: (rule) => rule.regex(TIME, { name: "HH:MM" }),
    }),
    defineField({
      name: "close",
      title: "Fermeture",
      type: "string",
      validation: (rule) => rule.regex(TIME, { name: "HH:MM" }),
    }),
  ],
  // Rules on the whole object: they see both fields at once
  validation: (rule) =>
    rule.custom((day: OpeningDay | undefined) => {
      if (!day?.open && !day?.close) {
        return true; // closed
      }
      if (!day.open || !day.close) {
        return "Remplissez l’ouverture et la fermeture, ou laissez les deux vides si c’est fermé.";
      }
      // "HH:MM" strings compare in the right order, no need to turn them into dates
      if (day.open >= day.close) {
        return "L’heure de fermeture doit être après l’heure d’ouverture.";
      }
      return true;
    }),
});
