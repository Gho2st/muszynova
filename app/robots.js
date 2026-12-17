export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/*/admin"],
      },
    ],
    sitemap: `https://muszynova.pl/sitemap.xml`,
  };
}
