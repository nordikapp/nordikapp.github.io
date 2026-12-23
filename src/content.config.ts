import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const l10n = z.object({ fr: z.string(), en: z.string() });
// Chemin d'image unique, ou un par langue.
const img = z.union([z.string(), l10n]);
const l10nList = z.object({ fr: z.array(z.string()), en: z.array(z.string()) });

const apps = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/apps' }),
  schema: z.object({
    name: z.string(),
    order: z.number(),
    color: z.string(),
    monogram: z.string().max(2),
    // Icône réelle (PNG carré dans public/). Sans elle, la pastille affiche le monogramme.
    icon: z.string().optional(),
    status: z.enum(['live', 'beta', 'soon']),
    // Langues de l'interface, déclarées seulement si vérifiées.
    languages: z.array(z.enum(['fr', 'en'])).optional(),
    platforms: z.array(z.enum(['ios', 'android', 'web', 'macos', 'windows'])),
    maker: z.string(),
    tagline: l10n,
    description: l10n,
    // Comptes utilisateurs : active la page « suppression de compte » (exigée par Google Play).
    accounts: z.boolean(),
    dataCollected: l10nList,
    thirdParties: z.array(z.string()).default([]),
    links: z
      .object({
        appStore: z.string().url().optional(),
        googlePlay: z.string().url().optional(),
        web: z.string().url().optional(),
      })
      .default({}),
    // Site officiel de l'application, hors NordikApp : la fiche le décrit et y renvoie.
    website: img.optional(),
    privacyUpdated: z.coerce.date(),
    // Page vitrine enrichie (optionnel). Sans ces champs, la page reste minimale.
    seoTitle: l10n.optional(),
    seoDescription: l10n.optional(),
    free: z.boolean().default(false),
    category: z.string().default('UtilitiesApplication'),
    ogImage: img.optional(),
    headline: l10n.optional(),
    // « En bref » : définition autonome, reprise telle quelle par l'accueil et les moteurs de réponse.
    summary: l10n.optional(),
    // Prix en une phrase (affiché dans « En bref »).
    price: l10n.optional(),
    // Caractéristiques vérifiées, affichées en tableau sous « En bref ».
    facts: z.array(z.object({ label: l10n, value: l10n })).default([]),
    screenshots: z.array(z.object({ src: img, alt: l10n })).default([]),
    steps: z.array(z.object({ title: l10n, text: l10n })).default([]),
    features: z.array(z.object({ icon: z.string(), title: l10n, text: l10n })).default([]),
    audience: l10nList.optional(),
    faq: z.array(z.object({ q: l10n, a: l10n })).default([]),
  }),
});

// Guides par intention de recherche : un fichier Markdown par guide et par langue
// (src/content/guides/<fr|en>/<slug>.md), publié sous /apps/<app>/<slug>/.
const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    app: z.string(),
    page: z.string(),
    order: z.number(),
    title: z.string(),
    // Titre court pour les listes de liens.
    navTitle: z.string(),
    description: z.string(),
    updated: z.coerce.date(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

export const collections = { apps, guides };
