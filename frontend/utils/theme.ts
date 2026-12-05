import type { CSSProperties } from "react";
import { EB_Garamond, Fraunces, Lora } from "next/font/google";

// What the booksellers chose in Sanity ("Infos de la librairie" > Apparence).
// Sanity leaves a field out when it is empty, and the whole thing is null until the document is published
export type ThemeChoice = { palette?: string; font?: string } | null;

// The keys must match the lists in studio/schemaTypes/siteSettings.ts.
// Only these colours change: cream and ink stay the same, so text stays readable with every palette.
// lime is the light colour written on dark backgrounds (hero, practical info)
const PALETTES = {
  "olive-prune": { primary: "#656948", primaryDark: "#464a31", burgundy: "#6b3a3c", lime: "#c3d26a" },
  "encre-terracotta": { primary: "#2f4858", primaryDark: "#1f3240", burgundy: "#a0522d", lime: "#e0b354" },
  "foret-moutarde": { primary: "#3d5a45", primaryDark: "#283d2e", burgundy: "#7a3b2e", lime: "#d9b44a" },
};

// next/font downloads the fonts at build time, so every possible choice is declared here,
// each in its own const at the top of the module (next/font refuses anything else).
// They all define the same variable, --font-serif, so the CSS doesn't need to know which one is chosen.
// No weight list: they are variable fonts, every weight comes in one file. Italic for the booksellers' notes (BookCard).
// preload: false on the extra two, otherwise every visitor would download all three
const garamond = EB_Garamond({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif" });
const lora = Lora({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", preload: false });
const fraunces = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", preload: false });

const FONTS = { garamond, lora, fraunces };

// Props for the div that wraps the whole site (_app.tsx).
// Object.hasOwn: an unknown or old value falls back to the default instead of breaking the page
export function themeProps(theme: ThemeChoice | undefined) {
  const palette =
    theme?.palette && Object.hasOwn(PALETTES, theme.palette)
      ? PALETTES[theme.palette as keyof typeof PALETTES]
      : PALETTES["olive-prune"];
  const font = theme?.font && Object.hasOwn(FONTS, theme.font) ? FONTS[theme.font as keyof typeof FONTS] : garamond;

  return {
    // .variable defines --font-serif (used by the titles' CSS); .className applies the font to everything else
    className: `${font.variable} ${font.className}`,
    // These replace the values of :root in globals.css, for everything inside the site
    style: {
      "--primary": palette.primary,
      "--primary-dark": palette.primaryDark,
      "--burgundy": palette.burgundy,
      "--lime": palette.lime,
    } as CSSProperties,
  };
}
