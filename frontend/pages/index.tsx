import Head from "next/head";
import type { GetServerSideProps } from "next";
// "@/" = the root of frontend/ (alias defined in tsconfig.json → "paths")
import Home from "@/components/Home";
import type { ShopEvent } from "@/types/ShopEvent";
import type { Pick } from "@/types/Book";
import type { OpeningHours } from "@/types/OpeningHours";
import type { SiteSettings } from "@/types/SiteSettings";
import type { Bookseller } from "@/types/Bookseller";
import { openingHours } from "@/data/openingHours";
import { sanityQuery } from "@/utils/sanity";
import { useTranslation } from "@/utils/i18n";
import type { ThemeChoice } from "@/utils/theme";

type HomePageProps = {
  events: ShopEvent[];
  picks: Pick[];
  booksellers: Bookseller[];
  settings: SiteSettings;
  theme: ThemeChoice; // read by _app.tsx, not by this page
};

// GROQ, Sanity's query language. Read *[...] as "every document where…", and {...} as "keep these fields".
// The outer { } runs the three queries in ONE request, like the Promise.all we had with the Express API.
// "id": _id renames a field; image.asset->url follows the reference to the uploaded file and returns its URL.
const HOME_QUERY = `{
  "events": *[_type == "event"] | order(date asc) {
    "id": _id, title, date, time, description, "imageUrl": image.asset->url
  },
  "picks": *[_type == "pick"] | order(_createdAt desc) {
    "id": _id, isbn, title, author, note, "photoUrl": cover.asset->url
  },
  "booksellers": *[_type == "bookseller"] | order(coalesce(order, 999) asc, name asc) {
    "id": _id, name, role, bio, "photoUrl": photo.asset->url
  },
  "settings": *[_id == "siteSettings"][0] {
    notice, hours, tagline, about,
    "heroImageUrl": heroImage.asset->url,
    "heroImageAlt": heroImage.alt
  },
  "theme": *[_id == "siteSettings"][0] {
    "primary": primaryColor.hex, "accent": accentColor.hex, "light": lightColor.hex, font
  }
}`;

// Sanity stores the hours by day name (studio/schemaTypes/siteSettings.ts); the site uses an array, Monday first
const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"] as const;
type SanityDay = { open?: string; close?: string } | null;
type SanityHours = Partial<Record<(typeof DAYS)[number], SanityDay>> | null;

type HomeQueryResult = {
  events: ShopEvent[];
  picks: Pick[];
  booksellers: Bookseller[];
  // null until "Infos de la librairie" is published for the first time
  settings: (Omit<SiteSettings, "hours"> & { hours: SanityHours }) | null;
  theme: ThemeChoice;
};

function toOpeningHours(hours: SanityHours): OpeningHours[] {
  if (!hours) {
    return openingHours; // nothing published yet: the hours written in data/
  }
  return DAYS.map((day) => ({ open: hours[day]?.open ?? null, close: hours[day]?.close ?? null }));
}

export const getServerSideProps: GetServerSideProps<HomePageProps> = async () => {
  // Postgres (Express API):
  // const [eventsData, picksData] = await Promise.all([
  //   apiRequest<{ events: ShopEvent[] }>("/events"),
  //   apiRequest<{ picks: Pick[] }>("/picks"),
  // ]);
  const content = await sanityQuery<HomeQueryResult>(HOME_QUERY);
  const settings = content?.settings;

  return {
    props: {
      events: content?.events ?? [],
      picks: content?.picks ?? [],
      booksellers: content?.booksellers ?? [],
      settings: {
        notice: settings?.notice ?? null,
        hours: toOpeningHours(settings?.hours ?? null),
        heroImageUrl: settings?.heroImageUrl ?? null,
        heroImageAlt: settings?.heroImageAlt ?? null,
        tagline: settings?.tagline ?? null,
        about: settings?.about ?? null,
      },
      theme: content?.theme ?? null,
    },
  };
};

export default function HomePage({ events, picks, booksellers, settings }: HomePageProps) {
  const { t } = useTranslation();

  return (
    <>
      <Head>
        <title>{t.home.metaTitle}</title>
        <meta name="description" content={t.home.metaDescription} />
      </Head>
      <Home events={events} picks={picks} booksellers={booksellers} settings={settings} />
    </>
  );
}
