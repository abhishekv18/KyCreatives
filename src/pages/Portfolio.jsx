import { useEffect, useState } from "react";
import { ScrollTrigger } from "../lib/motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import PageHero from "../components/ui/PageHero";
import Button from "../components/ui/Button";
import PartnersStrip from "../components/ui/PartnersStrip";
import QuickEnquiry from "../components/ui/QuickEnquiry";
import FeaturedSites from "../components/ui/FeaturedSites";
import ContactCTA from "../components/ui/ContactCTA";
import { Glow, Pattern } from "../components/art/Art";
import { projects as allProjects, projectBySlug, GROUPS, shotSrc } from "../data/projects";
import JsonLd from "../components/seo/JsonLd";
import { ORIGIN } from "../lib/serviceSchema";
import { track } from "../lib/analytics";

// MaaCubs is shown elsewhere on the site, not in this grid
const projects = allProjects.filter((p) => p.slug !== "maacubs");

const domainOf = (url) => url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");

// "Homepage preview of The Decorshed online store"
const kindWord = (p) => (p.kind === "E-commerce store" ? "online store" : p.kind.toLowerCase());

// The listing as structured data: the page, its breadcrumb, and the projects
// in the order they appear in the grid. No ratings or reviews.
const PAGE_URL = `${ORIGIN}/portfolio`;
const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${PAGE_URL}#page`,
      url: PAGE_URL,
      name: "Website Portfolio",
      description:
        "Websites and online stores designed and developed by KY Creatives for fashion, decor, wellness, media, real estate and growing businesses.",
      isPartOf: { "@id": `${ORIGIN}/#website` },
      creator: { "@id": `${ORIGIN}/#organization` },
      publisher: { "@id": `${ORIGIN}/#organization` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: projects.length,
        itemListElement: projects.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "WebSite",
            name: p.name,
            url: p.liveUrl,
            description: p.summary,
            creator: { "@id": `${ORIGIN}/#organization` },
          },
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${ORIGIN}/` },
        { "@type": "ListItem", position: 2, name: "Our Work", item: PAGE_URL },
      ],
    },
  ],
};

/*
  Every website in the portfolio, in KY Creatives' own order (the KY Creatives
  Linktree, with BrandGap and MaaCubs at the end), as tall cards with a browser bar and a link to
  the live site.
  A row of filters narrows the grid by kind of website; the enquiry form
  closes the page.
*/
/* Hero centrepiece: three live client sites fanned like proofs on a desk,
   with a few plain facts floating beside them. */
function HeroStack() {
  const picks = ["rugsandroses", "thedecorshed", "ramysprofessional"].map((s) => projectBySlug[s]);
  return (
    <div className="pf-stack" aria-hidden="true">
      {picks.map((p, i) => (
        <figure key={p.slug} className={`pf-stack__card pf-stack__card--${i + 1}`}>
          <span className="pf-card__bar">
            <i />
            <i />
            <i />
            <span>{domainOf(p.liveUrl)}</span>
          </span>
          <img src={shotSrc(p.slug, "portfolio").src.replace(".webp", "-sm.webp")} alt="" width="640" height="800" />
        </figure>
      ))}
      <span className="pf-stack__badge pf-stack__badge--b">
        <i /> Every site is live today
      </span>
    </div>
  );
}

export default function Portfolio() {
  usePageMeta({
    fullTitle: "Website Portfolio | E-commerce & Business Website Projects | KY Creatives",
    description:
      "Explore websites and online stores designed and developed by KY Creatives for fashion, decor, wellness, media, real estate and growing businesses.",
    ogTitle: "Website Portfolio | KY Creatives",
    ogDescription: "Explore live websites and online stores designed and developed by KY Creatives across multiple industries.",
    ogImage: "/og/kycreatives-website-portfolio.jpg",
    ogImageAlt: "A collage of live websites and online stores built by KY Creatives",
  });
  const [filter, setFilter] = useState("all");
  // the grid changes height when filtered, so scroll positions are re-measured
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [filter]);
  // every card stays mounted and the filter only hides the others, so each
  // card keeps the scroll reveal it was given when the page loaded
  const shown = filter === "all" ? projects : projects.filter((p) => p.group === filter);
  const groups = GROUPS.filter((g) => projects.some((p) => p.group === g.id));
  const shownLabel = groups.find((g) => g.id === filter)?.label || "All websites";
  const pick = (id, label) => {
    setFilter(id);
    track("portfolio_filter", { filter: label });
  };
  const visit = (p) => track("project_click", { project_name: p.name, link_url: p.liveUrl });

  return (
    <>
      <JsonLd data={SCHEMA} />
      <PageHero
        theme="ink"
        breadcrumb={[
          { label: "Home", to: "/" },
          { label: "Our Work", to: "/portfolio" },
          { label: "Websites and E-commerce stores" },
        ]}
        kickerTone="aqua"
        lines={["Websites built", "to do real work."]}
        lead="Explore websites and online stores designed and developed by KY Creatives for businesses across fashion, home decor, wellness, media, real estate and more. Every project brings together thoughtful design, reliable development and a clear purpose."
        art={
          <>
            <Glow />
            <Pattern kind="dots" />
          </>
        }
        aside={<HeroStack />}
        className="phero--portfolio"
      >
        <div className="phero__actions" data-reveal="up" data-delay="0.3">
          <Button href="#enquiry" variant="flame">
            Start your website
          </Button>
          <Button href="#all-work" variant="ghost">
            See all work
          </Button>
        </div>
        <ul role="list" className="afacts t-meta" data-reveal="up" data-delay="0.4">
          <li>
            <span>Live projects</span>
            {projects.length}+ websites
          </li>
          <li>
            <span>Sectors</span>
            Fashion, decor, wellness, media
          </li>
          <li>
            <span>Delivered</span>
            Design, build and launch
          </li>
        </ul>
      </PageHero>

      <FeaturedSites slugs={["thedecorshed", "ramysprofessional", "vibhadesigns"]} />

      <section className="pf" id="all-work" data-tone="light" aria-labelledby="pf-title">
        <div className="container">
          <div className="pf__head">
            <h2 id="pf-title" className="sr-only">
              Portfolio projects
            </h2>
            <ul role="list" className="pf__filters" aria-label="Filter websites">
              <li>
                <button type="button" className="pf__filter" aria-pressed={filter === "all"} onClick={() => pick("all", "All")}>
                  All
                </button>
              </li>
              {groups.map((g) => (
                <li key={g.id}>
                  <button type="button" className="pf__filter" aria-pressed={filter === g.id} onClick={() => pick(g.id, g.label)}>
                    {g.label}
                  </button>
                </li>
              ))}
            </ul>
            <p className="sr-only" aria-live="polite">
              Showing: {shownLabel}
            </p>
            <Link to="/portfolio/apps" className="pf__apps link-u">
              App portfolio
            </Link>
          </div>

          <ol role="list" className="pf__grid">
            {projects.map((p, n) => {
              const tall = shotSrc(p.slug, "portfolio");
              const i = shown.indexOf(p);
              return (
                <li key={p.slug} className="pf-card" hidden={i < 0} data-reveal="rise" data-delay={(n % 3) * 0.08}>
                  <a
                    className="pf-card__shot"
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${p.name} website (opens in a new tab)`}
                    onClick={() => visit(p)}
                  >
                    <span className="pf-card__bar" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <span>{domainOf(p.liveUrl)}</span>
                    </span>
                    <img
                      src={tall.src}
                      srcSet={tall.srcSet}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 92vw"
                      alt={`Homepage preview of ${/^the /i.test(p.name) ? "" : "the "}${p.name} ${kindWord(p)}`}
                      loading={n >= 3 ? "lazy" : "eager"}
                      width="720"
                      height="900"
                    />
                    <span className="pf-card__over">
                      <span>{p.summary}</span>
                    </span>
                    <span className="pf-card__visit">
                      Visit site <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <div className="pf-card__info">
                    <h3 className="pf-card__name">
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.name} website (opens in a new tab)`}
                        onClick={() => visit(p)}
                      >
                        {p.name}
                      </a>
                    </h3>
                    <span className="pf-card__meta t-meta">
                      {p.sector} · {p.kind}
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <QuickEnquiry
        source="Portfolio"
        kicker="Start your project"
        lines={["Like what you see?", "Let's build yours."]}
        lead="Tell us about your business, the kind of website you need and what you want it to achieve. We’ll review your requirements and get back to you with a clear next step."
        theme="portfolio"
        interest="Website"
        anchor="enquiry"
      />
      <PartnersStrip seeAll="#all-work" />
      <ContactCTA lines={["Your website could", "be the next one."]} to="#enquiry" />
    </>
  );
}
