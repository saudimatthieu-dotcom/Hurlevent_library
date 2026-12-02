import { useRouter } from "next/router";
import { fr, type Dictionary } from "@/locales/fr";
import { en } from "@/locales/en";

const dictionaries = { fr, en };

export type Locale = keyof typeof dictionaries;

// The text in the current language; English falls back to French when the bookseller left it empty.
// null = nothing written at all, so the caller uses its own default from the dictionary.
export function localize(text: { fr: string | null; en: string | null } | null, locale: Locale): string | null {
  return text?.[locale] || text?.fr || null;
}

// Next.js puts the locale in the URL ("/" → fr, "/en" → en); this hook returns the matching dictionary
export function useTranslation(): { t: Dictionary; locale: Locale } {
  const { locale } = useRouter();
  const current: Locale = locale === "en" ? "en" : "fr";
  return { t: dictionaries[current], locale: current };
}
