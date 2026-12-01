/*
  Structured data for a service page: the Service itself (provided by the
  site-wide Organization), the visible breadcrumb trail, and an FAQPage whose
  questions and answers are exactly the ones in the page's accordion.
*/
export const ORIGIN = "https://www.kycreatives.com";

export function serviceSchema(service, { serviceType, description }) {
  const url = `${ORIGIN}${service.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.name,
        serviceType,
        url,
        description,
        provider: { "@id": `${ORIGIN}/#organization` },
        areaServed: "Worldwide",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${service.name} services`,
          itemListElement: service.offerings.map((o) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: o.title, description: o.body },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${ORIGIN}/` },
          { "@type": "ListItem", position: 2, name: service.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
