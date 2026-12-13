import { defineRouting } from "next-intl/routing";

/**
 * IEDF supports English (default) and Igbo.
 * Per the Content Outline / Technical Architecture, Igbo translations
 * are scoped to key pages at launch (Home, About: Our Story & Mission,
 * Contact) — untranslated fields fall back to English automatically,
 * they are never a broken/missing page.
 */
export const routing = defineRouting({
  locales: ["en", "ig"],
  defaultLocale: "en",
  // HTML hreflang is the canonical alternate set. The middleware header
  // would point x-default at `/`, which only redirects to `/en`.
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
