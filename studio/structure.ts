import type { StructureResolver } from "sanity/structure";

// Document types that must exist exactly once (no "new", no "delete", no "duplicate")
export const SINGLETON_TYPES = new Set(["siteSettings"]);

// The Studio's left-hand menu. Without this, Sanity lists every type in schema order,
// and "Infos de la librairie" would be a list where the booksellers could create several.
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Contenu")
    .items([
      // A fixed documentId: the menu opens THE settings document directly, no list in between
      S.listItem()
        .title("Infos de la librairie")
        .id("siteSettings")
        .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
      S.divider(),
      S.listItem()
        .title("Rencontres")
        .schemaType("event")
        .child(
          S.documentTypeList("event")
            .title("Rencontres")
            .defaultOrdering([{ field: "date", direction: "desc" }]),
        ),
      S.listItem()
        .title("Coups de cœur")
        .schemaType("pick")
        .child(
          S.documentTypeList("pick")
            .title("Coups de cœur")
            .defaultOrdering([{ field: "_createdAt", direction: "desc" }]),
        ),
      S.listItem()
        .title("Les libraires")
        .schemaType("bookseller")
        .child(
          S.documentTypeList("bookseller")
            .title("Les libraires")
            .defaultOrdering([{ field: "order", direction: "asc" }]),
        ),
    ]);
