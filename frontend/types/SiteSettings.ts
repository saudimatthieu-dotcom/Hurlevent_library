import type { OpeningHours } from "@/types/OpeningHours";

// A text written in the Studio in both languages (English may be empty)
export type LocalizedText = {
  fr: string | null;
  en: string | null;
};

// "Infos de la librairie" from Sanity, as the components receive it.
// Every field the booksellers left empty is null, and the component then uses the text from locales/.
export type SiteSettings = {
  notice: LocalizedText | null;
  hours: OpeningHours[]; // Monday first, never empty: data/openingHours.ts is the fallback
  heroImageUrl: string | null;
  heroImageAlt: string | null;
  tagline: LocalizedText | null;
  about: LocalizedText | null;
};
