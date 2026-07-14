import { SITE, HOURS } from "@/lib/site";

export function StructuredData() {
  const openingHours = HOURS.filter((h) => h.open && h.close).map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: `https://schema.org/${h.day}`,
    opens: h.open,
    closes: h.close,
  }));

  const data = {
    "@context": "https://schema.org",
    "@type": "ShoeStore",
    name: SITE.name,
    description:
      "Master cobbler on the Danforth offering shoe & boot resoling, heel tips, leather repair, boot stretching, and shoe shine in Toronto.",
    telephone: "+14164635085",
    url: SITE.url,
    image: `${SITE.url}/images/boots-dark.jpg`,
    hasMap: SITE.mapsDirections,
    // TODO: add `sameAs: [...]` with the Google Business Profile + social URLs,
    // and real `aggregateRating`/`review` once wired to live Google reviews.
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postal,
      addressCountry: SITE.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.geo.lat,
      longitude: SITE.geo.lng,
    },
    openingHoursSpecification: openingHours,
    priceRange: "$$",
    areaServed: "Toronto",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
