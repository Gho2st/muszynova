// lib/seo.js
// Wspólne metadane SEO: canonical, hreflang i Open Graph dla każdej strony.
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";

export const SITE_URL = "https://muszynova.pl";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/opengraph-image.png`;

// Kod języka dla hreflang / <html lang>. Adresy zostają /ua/..., ale
// poprawny kod języka ukraińskiego to "uk" ("ua" to kod kraju).
export function hreflang(locale) {
  return locale === "ua" ? "uk" : locale;
}

const OG_LOCALE = {
  pl: "pl_PL",
  en: "en_GB",
  sk: "sk_SK",
  ua: "uk_UA",
  de: "de_DE",
};

// Pełny URL strony w danym języku (pl bez prefiksu)
export function localizedUrl(path, locale) {
  const localized = routing.pathnames[path]?.[locale] ?? path;
  const suffix = localized === "/" ? "" : localized;
  return locale === routing.defaultLocale
    ? `${SITE_URL}${suffix || "/"}`
    : `${SITE_URL}/${locale}${suffix}`;
}

// Alternatywne wersje językowe strony (hreflang)
export function languageAlternates(path) {
  const languages = Object.fromEntries(
    routing.locales.map((l) => [hreflang(l), localizedUrl(path, l)]),
  );
  languages["x-default"] = localizedUrl(path, routing.defaultLocale);
  return languages;
}

/**
 * Metadane strony na podstawie tłumaczeń `namespace` (klucze title, description)
 * i ścieżki z routing.pathnames.
 */
export async function pageMetadata({ locale, path, namespace, image }) {
  const t = await getTranslations({ locale, namespace });
  const title = t("title");
  const description = t("description");
  const url = localizedUrl(path, locale);

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: languageAlternates(path),
    },
    openGraph: {
      type: "website",
      siteName: "Muszynova",
      locale: OG_LOCALE[locale],
      url,
      title,
      description,
      images: [image ?? DEFAULT_OG_IMAGE],
    },
  };
}
