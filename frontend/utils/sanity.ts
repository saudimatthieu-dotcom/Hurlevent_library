// Reads what the booksellers publish in Sanity Studio (the studio/ folder).
// A plain fetch to Sanity's HTTP query API, so no package is needed: same idea as apiRequest in api.ts.

// "import type": only the type is used, so the fonts declared in theme.ts don't come along
import type { ThemeChoice } from "@/utils/theme";

// No NEXT_PUBLIC_ prefix: only getServerSideProps (on the server) calls Sanity, the browser never does
const PROJECT_ID = process.env.SANITY_PROJECT_ID;
const DATASET = process.env.SANITY_DATASET ?? "production";

// Sanity versions its API by date: the query behaves the way it did on that day, even if the API changes later
const API_VERSION = "2026-12-01";

// Returns null when Sanity isn't configured or can't be reached: the pages then fall back to the texts in the code
export async function sanityQuery<T>(query: string): Promise<T | null> {
  if (!PROJECT_ID) {
    return null;
  }

  // api.sanity.io rather than apicdn.sanity.io: the CDN can answer with a slightly older copy,
  // and a bookseller who changes the hours expects to see them on the next refresh
  const url = new URL(`https://${PROJECT_ID}.api.sanity.io/v${API_VERSION}/data/query/${DATASET}`);
  url.searchParams.set("query", query);

  try {
    const response = await fetch(url);
    if (!response.ok) {
      return null;
    }
    // Sanity wraps the answer: { query, result, ms }
    const data = (await response.json()) as { result: T };
    return data.result;
  } catch {
    return null;
  }
}

// The colours and font chosen in Sanity, for the pages that don't already read siteSettings (index.tsx does it in HOME_QUERY)
export async function getTheme(): Promise<ThemeChoice> {
  return sanityQuery<ThemeChoice>(`*[_id == "siteSettings"][0]{
    "primary": primaryColor.hex, "accent": accentColor.hex, "light": lightColor.hex, font
  }`);
}
