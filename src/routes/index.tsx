import { createFileRoute } from "@tanstack/react-router";
import Portfolio from "@/components/Portfolio";

const SITE_URL = "https://sriman-portfolio.lovable.app";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sriman S — Demo Engineer & Appian Developer" },
      {
        name: "description",
        content:
          "Portfolio of Sriman S — Demo Engineer at Appian, building and curating demos on the Appian platform.",
      },
      { property: "og:title", content: "Sriman S — Demo Engineer" },
      {
        property: "og:description",
        content:
          "Appian developer building enterprise workflow solutions and streamlining business processes through low-code.",
      },
      { property: "og:url", content: SITE_URL + "/" },
    ],
    links: [{ rel: "canonical", href: SITE_URL + "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Sriman S",
          jobTitle: "Demo Engineer",
          worksFor: { "@type": "Organization", name: "Appian" },
          url: SITE_URL,
        }),
      },
    ],
  }),
  component: Portfolio,
});
