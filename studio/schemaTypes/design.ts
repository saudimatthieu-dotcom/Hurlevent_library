import { defineField } from "sanity";

// The "Apparence" tab of "Infos de la librairie": the site's colours and font.
// Must stay in step with frontend/utils/theme.ts (same default colours, same font keys).

// What the site shows when a colour field is empty
const DEFAULT_COLORS = { primary: "#656948", accent: "#6b3a3c", light: "#c3d26a" };
const CREAM = "#f6f1e7"; // the page background, which doesn't change

// --- Readability check (WCAG contrast ratio: 4.5 is the minimum for normal-sized text) ---

// The color plugin stores { hex: "#rrggbb", rgb, hsl, ... }: only hex is needed
function hexOf(value: unknown, fallback: string): string {
  const hex = (value as { hex?: string } | undefined)?.hex;
  return hex && /^#[0-9a-f]{6}$/i.test(hex) ? hex : fallback;
}

// How bright a colour looks to the eye, from 0 (black) to 1 (white)
function luminance(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [n >> 16, n >> 8, n].map((channel) => {
    const c = (channel & 255) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

const MIN_CONTRAST = 4.5;

// --- Fields ---

// Warnings, not errors: the booksellers can still publish, they are only told the text may be hard to read
const darkColorField = (name: string, title: string, description: string, fallback: string) =>
  defineField({
    name,
    title,
    type: "color",
    group: "design",
    description,
    options: { disableAlpha: true },
    validation: (rule) =>
      rule
        .custom(
          (value) =>
            contrast(hexOf(value, fallback), CREAM) >= MIN_CONTRAST ||
            "Couleur trop claire : le texte écrit dans cette couleur sur le fond crème sera difficile à lire.",
        )
        .warning(),
  });

export const designFields = [
  darkColorField(
    "primaryColor",
    "Couleur principale",
    "Le bandeau du haut, les rencontres, les boutons et les liens. À l’origine : vert olive (#656948). Videz le champ pour la retrouver.",
    DEFAULT_COLORS.primary,
  ),
  darkColorField(
    "accentColor",
    "Deuxième couleur",
    "Les bandeaux « Infos pratiques » et « Les libraires », et certains titres. À l’origine : prune (#6b3a3c). Videz le champ pour la retrouver.",
    DEFAULT_COLORS.accent,
  ),
  defineField({
    name: "lightColor",
    title: "Couleur claire",
    type: "color",
    group: "design",
    description:
      "Les détails écrits sur les bandeaux de couleur (jour d’ouverture, liens). À l’origine : vert anis (#c3d26a). Videz le champ pour la retrouver.",
    options: { disableAlpha: true },
    // Written on top of the two other colours, so it must stand out from both
    validation: (rule) =>
      rule
        .custom((value, context) => {
          // Nothing changed yet: no warning. The original anise green on olive is only 3.5:1,
          // a design question for us, not something to bother the booksellers with
          if (!value && !context.document?.primaryColor && !context.document?.accentColor) {
            return true;
          }
          const light = hexOf(value, DEFAULT_COLORS.light);
          const primary = hexOf(context.document?.primaryColor, DEFAULT_COLORS.primary);
          const accent = hexOf(context.document?.accentColor, DEFAULT_COLORS.accent);
          return (
            Math.min(contrast(light, primary), contrast(light, accent)) >= MIN_CONTRAST ||
            "Pas assez de différence avec la couleur principale ou la deuxième couleur : le texte sera difficile à lire."
          );
        })
        .warning(),
  }),
  defineField({
    name: "font",
    title: "Police",
    type: "string",
    group: "design",
    description:
      "La police de tout le site. « Classique » = avec empattements (les petits pieds des lettres, comme dans un livre), « moderne » = sans. Vide = EB Garamond.",
    // The values must match FONTS in frontend/utils/theme.ts
    options: {
      list: [
        { title: "EB Garamond — classique (la police d’origine)", value: "garamond" },
        { title: "Cormorant Garamond — classique, fine et élégante", value: "cormorant" },
        { title: "Libre Baskerville — classique", value: "baskerville" },
        { title: "Crimson Pro — classique", value: "crimson" },
        { title: "Lora — classique, plus ronde", value: "lora" },
        { title: "Literata — classique, faite pour lire longtemps", value: "literata" },
        { title: "Source Serif — classique", value: "sourceSerif" },
        { title: "Newsreader — classique, style journal", value: "newsreader" },
        { title: "Merriweather — classique, très lisible", value: "merriweather" },
        { title: "Playfair Display — classique, contrastée", value: "playfair" },
        { title: "Fraunces — classique, avec du caractère", value: "fraunces" },
        { title: "Bitter — classique, lettres épaisses", value: "bitter" },
        { title: "Inter — moderne, neutre", value: "inter" },
        { title: "Work Sans — moderne", value: "workSans" },
        { title: "DM Sans — moderne, géométrique", value: "dmSans" },
        { title: "Figtree — moderne, douce", value: "figtree" },
        { title: "Libre Franklin — moderne", value: "franklin" },
        { title: "Karla — moderne", value: "karla" },
        { title: "Nunito — moderne, arrondie", value: "nunito" },
        { title: "Raleway — moderne, élégante", value: "raleway" },
        { title: "Montserrat — moderne, large", value: "montserrat" },
        { title: "Josefin Sans — moderne, style années 20", value: "josefin" },
      ],
    },
  }),
];
