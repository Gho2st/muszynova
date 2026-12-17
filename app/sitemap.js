import { prisma } from "@/lib/prisma";
import { routing } from "@/i18n/routing";
import { hreflang, languageAlternates, localizedUrl, SITE_URL } from "@/lib/seo";

export const revalidate = 86400;

// Strony spoza sitemapy (panel admina, rezerwacja przed uruchomieniem)
const EXCLUDED = ["/admin", "/admin/restauracja", "/restauracja/rezerwacja"];

export default async function sitemap() {
  // Strony statyczne: każda wersja językowa jako osobny URL z hreflang
  const pageEntries = Object.keys(routing.pathnames)
    .filter((path) => !EXCLUDED.includes(path))
    .flatMap((path) => {
      const languages = languageAlternates(path);
      return routing.locales.map((locale) => ({
        url: localizedUrl(path, locale),
        alternates: { languages },
      }));
    });

  const posts = await prisma.post.findMany({
    where: { status: "published" },
    include: { translations: true },
    orderBy: { publishedAt: "desc" },
  });

  const postUrl = (locale, slug) =>
    locale === routing.defaultLocale
      ? `${SITE_URL}/blog/${slug}`
      : `${SITE_URL}/${locale}/blog/${slug}`;

  const blogPostEntries = posts.flatMap((post) => {
    const valid = post.translations.filter((t) =>
      routing.locales.includes(t.locale),
    );
    if (valid.length === 0) return [];

    const fallback =
      valid.find((t) => t.locale === routing.defaultLocale) ?? valid[0];

    const languages = {};
    valid.forEach((t) => {
      languages[hreflang(t.locale)] = postUrl(t.locale, t.slug);
    });
    languages["x-default"] = postUrl(fallback.locale, fallback.slug);

    return valid.map((t) => ({
      url: postUrl(t.locale, t.slug),
      lastModified: t.updatedAt ?? post.updatedAt ?? post.publishedAt,
      alternates: { languages },
    }));
  });

  return [...pageEntries, ...blogPostEntries];
}
