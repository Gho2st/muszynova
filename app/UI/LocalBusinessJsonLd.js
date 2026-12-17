// Dane strukturalne (schema.org) parku i restauracji dla Google.
// Godziny otwarcia trzymać w zgodzie ze stopką (app/UI/Footer/Footer.jsx).
import { SITE_URL } from "@/lib/seo";

const ALL_DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const address = {
  "@type": "PostalAddress",
  streetAddress: "ul. Złockie 77c",
  postalCode: "33-370",
  addressLocality: "Muszyna",
  addressRegion: "małopolskie",
  addressCountry: "PL",
};

const hours = (opens, closes) => [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ALL_DAYS,
    opens,
    closes,
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SportsActivityLocation",
      "@id": `${SITE_URL}/#park`,
      name: "Muszynova – Park Rekreacyjno-Sportowy",
      url: SITE_URL,
      telephone: "+48 509 445 000",
      email: "biuro@muszynova.pl",
      image: `${SITE_URL}/Muszynova-hotel.webp`,
      logo: `${SITE_URL}/Muszynova-mobile-logo.webp`,
      address,
      hasMap: "https://www.google.com/maps?cid=1361529953224185542",
      openingHoursSpecification: hours("11:00", "21:00"),
      sameAs: [
        "https://www.facebook.com/Parkmuszynova",
        "https://www.instagram.com/muszynova/",
        "https://www.tiktok.com/@park.muszynova",
      ],
    },
    {
      "@type": "Restaurant",
      "@id": `${SITE_URL}/#restauracja`,
      name: "Restauracja Muszynova",
      url: `${SITE_URL}/restauracja`,
      telephone: "+48 509 445 000",
      email: "biuro@muszynova.pl",
      image: `${SITE_URL}/Muszynova-hotel.webp`,
      address,
      servesCuisine: "Polska",
      menu: `${SITE_URL}/menu`,
      openingHoursSpecification: hours("12:00", "21:00"),
      containedInPlace: { "@id": `${SITE_URL}/#park` },
    },
  ],
};

export default function LocalBusinessJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
