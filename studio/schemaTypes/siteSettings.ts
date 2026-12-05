import { defineField, defineType } from "sanity";

// Everything that is still written in the code today (data/openingHours.ts, locales/*.ts).
// There is only ever ONE of these documents (a "singleton"): see structure.ts and sanity.config.ts.
// The initial values are what the site shows today, so the first opening starts from the current content.

const DAYS = [
  { name: "monday", title: "Lundi", open: "14:00", close: "19:00" },
  { name: "tuesday", title: "Mardi", open: "10:00", close: "20:00" },
  { name: "wednesday", title: "Mercredi", open: "10:00", close: "20:00" },
  { name: "thursday", title: "Jeudi", open: "10:00", close: "20:00" },
  { name: "friday", title: "Vendredi", open: "10:00", close: "20:00" },
  { name: "saturday", title: "Samedi", open: "10:00", close: "20:00" },
  { name: "sunday", title: "Dimanche", open: undefined, close: undefined },
];

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Infos de la librairie",
  type: "document",
  // Groups = tabs at the top of the form, so the hours don't get lost under the long texts
  groups: [
    { name: "hours", title: "Horaires", default: true },
    { name: "home", title: "Accueil" },
    { name: "about", title: "À propos" },
    { name: "design", title: "Apparence" },
  ],
  fields: [
    defineField({
      name: "notice",
      title: "Message temporaire",
      // Not localeString: here French is optional too, because an empty message means "show nothing"
      type: "object",
      group: "hours",
      description: "Ex. « Fermé exceptionnellement le 24 décembre ». Affiché en haut de la page d’accueil. Videz-le pour le retirer.",
      fields: [
        defineField({ name: "fr", title: "Français", type: "string" }),
        defineField({ name: "en", title: "English", type: "string" }),
      ],
    }),
    defineField({
      name: "hours",
      title: "Horaires de la semaine",
      type: "object",
      group: "hours",
      description: "Format 10:00. Laissez les deux heures vides les jours de fermeture.",
      fields: DAYS.map((day) => defineField({ name: day.name, title: day.title, type: "openingDay" })),
      initialValue: Object.fromEntries(DAYS.map((day) => [day.name, { open: day.open, close: day.close }])),
    }),
    defineField({
      name: "heroImage",
      title: "Photo d’accueil",
      type: "image",
      group: "home",
      description: "La grande photo en haut du site (la devanture, la librairie…). Format paysage.",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Description de la photo",
          type: "string",
          description: "Pour les personnes malvoyantes. Ex. « La devanture de la librairie ».",
        }),
      ],
    }),
    defineField({
      name: "tagline",
      title: "Phrase d’accueil",
      type: "localeString",
      group: "home",
      initialValue: { fr: "Librairie indépendante · Paris 20e", en: "Independent bookshop · Paris 20th" },
    }),
    defineField({
      name: "about",
      title: "Texte « La librairie »",
      type: "localeText",
      group: "about",
      initialValue: {
        fr: [
          "hurlevent est une librairie indépendante et généraliste installée en haut de la rue de Belleville, face au métro Télégraphe.",
          "Romans, essais, bandes dessinées, jeunesse : nos libraires choisissent chaque livre et vous conseillent avec plaisir. Tout au long de l’année, nous accueillons des rencontres et des dédicaces avec les auteurs.",
          "Un livre n’est pas en rayon ? Nous le commandons pour vous, à retirer en librairie.",
        ].join("\n\n"),
        en: [
          "hurlevent is an independent general bookshop at the top of rue de Belleville, opposite Télégraphe metro station.",
          "Novels, essays, comics, children's books: our booksellers choose every book and are happy to advise you. All year round, we host author meetings and signings.",
          "A book isn't on the shelf? We'll order it for you, to collect in the shop.",
        ].join("\n\n"),
      },
    }),
    // A short list rather than a colour picker: every choice was checked to stay readable.
    // The values must match PALETTES and FONTS in frontend/utils/theme.ts
    defineField({
      name: "palette",
      title: "Couleurs du site",
      type: "string",
      group: "design",
      description: "Les couleurs des titres, boutons et bandeaux. Le fond crème et le texte ne changent pas.",
      options: {
        layout: "radio",
        list: [
          { title: "Olive et prune (les couleurs actuelles)", value: "olive-prune" },
          { title: "Bleu encre et terracotta", value: "encre-terracotta" },
          { title: "Vert forêt et moutarde", value: "foret-moutarde" },
        ],
      },
      initialValue: "olive-prune",
    }),
    defineField({
      name: "font",
      title: "Police",
      type: "string",
      group: "design",
      options: {
        layout: "radio",
        list: [
          { title: "EB Garamond (la police actuelle)", value: "garamond" },
          { title: "Lora (plus ronde)", value: "lora" },
          { title: "Fraunces (plus de caractère)", value: "fraunces" },
        ],
      },
      initialValue: "garamond",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Infos de la librairie" }),
  },
});
