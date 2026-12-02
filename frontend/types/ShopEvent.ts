export type ShopEvent = {
  // Postgres: id: number;
  id: string; // Sanity's _id, e.g. "3f1c9a2e-…"
  title: string;
  date: string; // ISO format: "2026-11-05"
  time: string;
  description: string;
  imageUrl: string | null; // photo or poster uploaded in the Studio
};
