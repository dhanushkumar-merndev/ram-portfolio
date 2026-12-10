import { site, siteUrl } from "@/lib/site";

export function ld(data: object) {
  return (
    <script
      type="application/ld+json"
      // escape "<" so the payload can never close the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return ld({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${siteUrl}${it.path === "/" ? "" : it.path}`,
    })),
  });
}

/** Site-wide structured data: the studio as a local professional service, its founder, and the website. */
export default function JsonLd() {
  const business = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#studio`,
        name: site.name,
        alternateName: "interio by ram",
        description: site.description,
        url: siteUrl,
        logo: `${siteUrl}/logo-tile.webp`,
        image: `${siteUrl}/opengraph-image.jpg`,
        email: site.email,
        telephone: `+${site.phone}`,
        priceRange: "₹₹",
        founder: { "@id": `${siteUrl}/#designer` },
        areaServed: [
          { "@type": "City", name: "Bengaluru" },
          { "@type": "City", name: "Thiruvananthapuram" },
        ],
        address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressRegion: "Karnataka", addressCountry: "IN" },
        knowsAbout: ["Interior design", "Space planning", "3D visualisation", "Working drawings", "Ceiling design", "Project coordination"],
        sameAs: [site.instagram.url, site.youtube.url],
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#designer`,
        name: site.designer,
        jobTitle: "Independent interior designer",
        worksFor: { "@id": `${siteUrl}/#studio` },
        sameAs: [site.instagram.url, site.youtube.url],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: site.name,
        inLanguage: "en-IN",
        publisher: { "@id": `${siteUrl}/#studio` },
      },
    ],
  };
  return ld(business);
}
