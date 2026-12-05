import type { CSSProperties } from "react";
import {
  Bitter,
  Cormorant_Garamond,
  Crimson_Pro,
  DM_Sans,
  EB_Garamond,
  Figtree,
  Fraunces,
  Inter,
  Josefin_Sans,
  Karla,
  Libre_Baskerville,
  Libre_Franklin,
  Literata,
  Lora,
  Merriweather,
  Montserrat,
  Newsreader,
  Nunito,
  Playfair_Display,
  Raleway,
  Source_Serif_4,
  Work_Sans,
} from "next/font/google";

// What the booksellers chose in Sanity ("Infos de la librairie" > Apparence, see studio/schemaTypes/design.ts).
// Sanity leaves a field out when it is empty, and the whole thing is null until the document is published
export type ThemeChoice = { primary?: string; accent?: string; light?: string; font?: string } | null;

// --- Colours ---

// What the site shows when a colour field is empty (same values as design.ts in the Studio)
const DEFAULT_COLORS = { primary: "#656948", primaryDark: "#464a31", accent: "#6b3a3c", light: "#c3d26a" };

// Only "#rrggbb" gets through: the value goes into a style attribute, so nothing else from Sanity is trusted
const HEX = /^#[0-9a-f]{6}$/i;

function colorOr(value: string | undefined, fallback: string): string {
  return value && HEX.test(value) ? value : fallback;
}

// --primary-dark (footer, chat) isn't chosen in Sanity: it's the main colour with 30% black mixed in
function darken(hex: string, amount = 0.3): string {
  const n = parseInt(hex.slice(1), 16);
  const channels = [n >> 16, n >> 8, n].map((channel) => Math.round((channel & 255) * (1 - amount)));
  return `#${channels.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
}

// --- Fonts ---

// next/font downloads the fonts at build time and serves them from this site (not from Google's servers,
// which would send every visitor's IP address to Google). So every possible choice is declared here,
// each in its own const with written-out options (next/font refuses anything else).
// They all define the same variable, --font-serif, so the CSS doesn't need to know which one is chosen.
// All variable fonts (every weight in one file) with an italic (the booksellers' notes in BookCard).
// preload: false on all but the default, otherwise every visitor would download all of them:
// the browser only fetches a font when the page actually uses it
const garamond = EB_Garamond({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", preload: false });
const baskerville = Libre_Baskerville({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", preload: false });
const crimson = Crimson_Pro({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", preload: false });
const lora = Lora({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", preload: false });
const literata = Literata({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", preload: false });
const sourceSerif = Source_Serif_4({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", preload: false });
const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", preload: false });
const merriweather = Merriweather({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", preload: false });
const playfair = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", preload: false });
const fraunces = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", preload: false });
const bitter = Bitter({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", preload: false });
const inter = Inter({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", preload: false });
const workSans = Work_Sans({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", preload: false });
const dmSans = DM_Sans({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", preload: false });
const figtree = Figtree({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", preload: false });
const franklin = Libre_Franklin({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", preload: false });
const karla = Karla({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", preload: false });
const nunito = Nunito({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", preload: false });
const raleway = Raleway({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", preload: false });
const montserrat = Montserrat({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", preload: false });
const josefin = Josefin_Sans({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", preload: false });

// The keys must match the font list in studio/schemaTypes/design.ts
const FONTS = {
  garamond, cormorant, baskerville, crimson, lora, literata, sourceSerif, newsreader, merriweather, playfair, fraunces,
  bitter, inter, workSans, dmSans, figtree, franklin, karla, nunito, raleway, montserrat, josefin,
};

// --- What _app.tsx puts on the div that wraps the whole site ---

// Object.hasOwn: an unknown or old value falls back to the default instead of breaking the page
export function themeProps(theme: ThemeChoice | undefined) {
  const primary = colorOr(theme?.primary, DEFAULT_COLORS.primary);
  const font = theme?.font && Object.hasOwn(FONTS, theme.font) ? FONTS[theme.font as keyof typeof FONTS] : garamond;

  return {
    // .variable defines --font-serif (used by the titles' CSS); .className applies the font to everything else
    className: `${font.variable} ${font.className}`,
    // These replace the values of :root in globals.css, for everything inside the site
    style: {
      "--primary": primary,
      // Untouched main colour: keep the hand-picked dark olive rather than the computed one
      "--primary-dark": primary === DEFAULT_COLORS.primary ? DEFAULT_COLORS.primaryDark : darken(primary),
      "--burgundy": colorOr(theme?.accent, DEFAULT_COLORS.accent),
      "--lime": colorOr(theme?.light, DEFAULT_COLORS.light),
    } as CSSProperties,
  };
}
