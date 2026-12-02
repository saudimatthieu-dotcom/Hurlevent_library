import { defineField, defineType } from "sanity";

const ISBN = /^\d{10}(\d{3})?$/; // same rule as the backend (assistantTools.ts)

// Replaces the Prisma model Pick and the "Coups de cœur" admin tab.
// The ISBN is the link with the backend: the site uses it to fetch the cover and to reserve the book.
export const pick = defineType({
  name: "pick",
  title: "Coup de cœur",
  type: "document",
  fields: [
    defineField({
      name: "isbn",
      title: "ISBN",
      type: "string",
      description: "Les 13 chiffres au dos du livre, sans tirets (ex. 9782070360024).",
      validation: (rule) => [
        rule.required(),
        rule.regex(ISBN, { name: "ISBN" }).error("10 ou 13 chiffres, sans tirets ni espaces."),
        // Same check as the 409 "Book already in picks" in routes/picks.ts, but before saving
        rule.custom(async (isbn: string | undefined, context) => {
          if (!isbn || !context.document) {
            return true;
          }
          // A document being edited exists twice: "drafts.<id>" (draft) and "<id>" (published). Both are this book.
          const id = context.document._id.replace(/^drafts\./, "");
          const client = context.getClient({ apiVersion: "2026-12-01" });
          const others = await client.fetch<number>(
            `count(*[_type == "pick" && isbn == $isbn && !(_id in [$id, $draftId])])`,
            { isbn, id, draftId: `drafts.${id}` },
          );
          return others === 0 ? true : "Ce livre est déjà dans les coups de cœur.";
        }),
      ],
    }),
    defineField({
      name: "title",
      title: "Titre",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "author",
      title: "Auteur·ice",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "note",
      title: "Le mot du libraire",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "cover",
      title: "Couverture",
      type: "image",
      description: "Facultatif : sans photo, le site cherche la couverture à partir de l’ISBN.",
      options: { hotspot: true },
    }),
  ],
  orderings: [
    { title: "Ajoutés récemment", name: "createdDesc", by: [{ field: "_createdAt", direction: "desc" }] },
  ],
  preview: {
    select: { title: "title", subtitle: "author", media: "cover" },
  },
});
