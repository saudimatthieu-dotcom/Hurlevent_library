import type { LocalizedText } from "@/types/SiteSettings";

// A bookseller from Sanity ("Les libraires" in the Studio)
export type Bookseller = {
  id: string; // Sanity's _id
  name: string;
  role: LocalizedText | null; // e.g. "Rayon jeunesse et BD"
  bio: LocalizedText | null;
  photoUrl: string | null;
};
