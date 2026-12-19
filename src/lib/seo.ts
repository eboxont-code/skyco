import { BRAND_PHILOSOPHY, BRAND_SHORT_DESCRIPTION } from "@/lib/brand";

const SITE = "https://skyco.online";

/** First-party mark. Structured data must not point at a host asset path. */
export const ORGANIZATION_LOGO = `${SITE}/icons/icon-512.png`;

/** Share image tags for a route. Image lives at /og/<slug>.jpg (1200x630). */
export function shareMeta(slug: string, alt: string) {
  const url = `${SITE}/og/${slug}.jpg`;
  return [
    { property: "og:image", content: url },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: alt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: url },
    { name: "twitter:image:alt", content: alt },
  ];
}

type Crumb = { name: string; path: string };

export function productAppScript(
  name: string,
  path: string,
  description: string,
  category: string,
) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name,
      url: `${SITE}${path}`,
      description,
      applicationCategory: category,
      operatingSystem: "Web browser",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      publisher: { "@type": "Organization", name: "SkyCo", url: SITE },
    }),
  };
}

export function breadcrumbScript(crumbs: Crumb[]) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: `${SITE}${c.path}`,
      })),
    }),
  };
}

export function pageScript(type: string, name: string, path: string, description: string) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": type,
      name,
      url: `${SITE}${path}`,
      description,
      isPartOf: { "@type": "WebSite", name: "SkyCo", url: SITE },
    }),
  };
}

type OrganizationProduct = { name: string; path?: string; tagline: string };

/** Organization facts that are true on the site. No ratings, review counts or certifications. */
export function organizationScript(products: OrganizationProduct[] = []) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "SkyCo",
      url: SITE,
      logo: ORGANIZATION_LOGO,
      email: "support@skyco.online",
      slogan: BRAND_PHILOSOPHY,
      description: BRAND_SHORT_DESCRIPTION,
      subOrganization: products
        .filter((product) => product.path)
        .map((product) => ({
          "@type": "Organization",
          name: product.name,
          url: `${SITE}${product.path}`,
          description: product.tagline,
        })),
    }),
  };
}

/** FAQPage from the same question and answer text the page shows. */
export function faqPageScript(items: { q: string; text: string }[]) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: items.map(({ q, text }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text },
      })),
    }),
  };
}

export function aboutScript() {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: "About SkyCo",
      url: `${SITE}/about`,
      mainEntity: {
        "@type": "Organization",
        name: "SkyCo",
        url: SITE,
        logo: ORGANIZATION_LOGO,
        email: "support@skyco.online",
        slogan: BRAND_PHILOSOPHY,
        description: BRAND_SHORT_DESCRIPTION,
      },
    }),
  };
}
