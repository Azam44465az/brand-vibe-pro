import { FAQ_EXTRA } from "./faq-extra";

const SITE = "https://hirescoobie.com";
const ORG_ID = `${SITE}/#organization`;

export const SOCIAL_LINKS = [
  "https://www.instagram.com/scoobieofficial_/",
  "https://www.linkedin.com/company/scoobieofficial/",
];

const ONE_LINER =
  "Scoobie is a video editing company where creators, brands, realtors and founders hire a personal video editor and content manager for Instagram and YouTube. The editor works exclusively on their brand.";

export const organizationLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "Scoobie",
      url: SITE,
      logo: `${SITE}/favicon-512.png`,
      description: ONE_LINER,
      sameAs: SOCIAL_LINKS,
      contactPoint: [
        { "@type": "ContactPoint", contactType: "customer support", email: "hello@hirescoobie.com", availableLanguage: "English" },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "Scoobie",
      publisher: { "@id": ORG_ID },
    },
  ],
};

type Platform = "Instagram" | "YouTube" | "Instagram and YouTube";

/** Service with the four ways to work with Scoobie as offers. Only Quick Edit has a public price. */
export function serviceLd(platform: Platform, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE}${path === "/" ? "/" : path}#service`,
    name: `Personal video editor and content manager for ${platform}`,
    serviceType: "Video editing as a service",
    description: ONE_LINER,
    url: `${SITE}${path}`,
    provider: { "@id": ORG_ID },
    areaServed: "Worldwide",
    audience: {
      "@type": "Audience",
      audienceType: "Creators, brands, realtors and founders creating content on Instagram and YouTube",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Ways to work with Scoobie",
      itemListElement: [
        {
          "@type": "Offer",
          name: "Quick Edit",
          description: "One-off editing of 1 to 2 videos, delivered in 24 or 48 hours depending on complexity, with 2 rounds of revisions.",
          price: "85",
          priceCurrency: "USD",
          priceSpecification: { "@type": "UnitPriceSpecification", price: "85", priceCurrency: "USD", unitText: "per video" },
        },
        {
          "@type": "Offer",
          name: "Try Scoobie",
          description: "Monthly plan with a dedicated editor and content manager, 48-hour standard turnaround. 3-month commitment, billed monthly.",
        },
        {
          "@type": "Offer",
          name: "Scoobie Plus",
          description: "Everything in Try Scoobie plus content repurposing and distribution, advanced creative work, AI-powered editing and priority queue. 3-month commitment, billed monthly.",
        },
        {
          "@type": "Offer",
          name: "Start a Project",
          description: "Project-based editing for specialised formats such as shows, series, talk shows and game shows, scoped and quoted per project.",
        },
      ],
    },
  };
}

/** FAQPage built from the shared answers that appear on the page. */
export const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_EXTRA.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export const ldScripts = (...items: object[]) =>
  items.map((item) => ({ type: "application/ld+json", children: JSON.stringify(item) }));
