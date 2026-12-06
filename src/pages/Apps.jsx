import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Check } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import PageHero from "../components/ui/PageHero";
import Button from "../components/ui/Button";
import SplitHeading from "../components/ui/SplitHeading";
import QuickEnquiry from "../components/ui/QuickEnquiry";
import PartnersStrip from "../components/ui/PartnersStrip";
import ContactCTA from "../components/ui/ContactCTA";
import { Glow, Orbits } from "../components/art/Art";
import { apps, designs } from "../data/apps";
import { gsap, prefersReducedMotion } from "../lib/motion";
import { Link } from "react-router-dom";
import JsonLd from "../components/seo/JsonLd";
import { ORIGIN } from "../lib/serviceSchema";
import { track } from "../lib/analytics";

// The app portfolio as structured data: the page, its breadcrumb, and the two
// apps in the order shown. Only verified details; no ratings, prices or downloads.
const PAGE_URL = `${ORIGIN}/portfolio/apps`;
const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${PAGE_URL}#page`,
      url: PAGE_URL,
      name: "Mobile App Portfolio",
      description: "Mobile apps designed and developed by KY Creatives, including MaaCubs healthcare and Achievam exam preparation applications.",
      isPartOf: { "@id": `${ORIGIN}/#website` },
      creator: { "@id": `${ORIGIN}/#organization` },
      publisher: { "@id": `${ORIGIN}/#organization` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: apps.length,
        itemListElement: apps.map((a, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "MobileApplication",
            name: a.name,
            operatingSystem: "Android",
            applicationCategory: a.category,
            description: a.summary,
            url: a.link.href,
            creator: { "@id": `${ORIGIN}/#organization` },
          },
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${ORIGIN}/` },
        { "@type": "ListItem", position: 2, name: "Our Work", item: `${ORIGIN}/portfolio` },
        { "@type": "ListItem", position: 3, name: "Applications and Software", item: PAGE_URL },
      ],
    },
  ],
};

/** A slim phone frame around a real app screen. */
function Phone({ src, alt = "", className = "", eager = false }) {
  return (
    <div className={`aphone ${className}`}>
      <div className="aphone__screen">
        <img src={src} alt={alt} width="390" height="792" loading={eager ? "eager" : "lazy"} decoding="async" />
      </div>
    </div>
  );
}

/* Hero: MaaCubs up front with a second of its screens, Achievam beside it */
function HeroPhones() {
  const byApp = Object.fromEntries(apps.map((a) => [a.slug, a]));
  const set = [byApp.maacubs?.screens[0], byApp.maacubs?.screens[1], byApp.achievam?.screens[0]].filter(Boolean);
  return (
    <div className="ahphones" aria-hidden="true">
      {set.map((src, k) => (
        <Phone key={src} src={src} className={`ahphones__p ahphones__p--${k + 1}`} eager />
      ))}
      {byApp.maacubs && (
        <p className="ahphones__tag ahphones__tag--a" style={{ "--c": byApp.maacubs.accent }}>
          <i />
          MaaCubs <span>Healthcare</span>
        </p>
      )}
      {byApp.achievam && (
        <p className="ahphones__tag ahphones__tag--b" style={{ "--c": byApp.achievam.accent }}>
          <i />
          Achievam <span>Exam prep</span>
        </p>
      )}
    </div>
  );
}

/*
  One app per band: its name and story across the top, every screen laid out
  side by side below in matching phones, then what we built in a ruled row.
  The row of phones drifts sideways as the band scrolls past.
*/
function AppCase({ app, index }) {
  const ref = useRef(null);
  const rowRef = useRef(null);

  // Phones: the swipe row steps to the next screen every few seconds and
  // loops; a touch pauses it until the visitor leaves it alone again.
  useEffect(() => {
    const row = rowRef.current;
    if (!row || prefersReducedMotion()) return;
    const narrow = window.matchMedia("(max-width: 899px)");
    let held = 0;
    const hold = () => (held = Date.now());
    row.addEventListener("pointerdown", hold, { passive: true });
    row.addEventListener("wheel", hold, { passive: true });
    const id = setInterval(() => {
      if (!narrow.matches || Date.now() - held < 6000) return;
      const r = row.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const step = row.firstElementChild ? row.firstElementChild.getBoundingClientRect().width + 16 : 200;
      const atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 4;
      row.scrollTo({ left: atEnd ? 0 : row.scrollLeft + step, behavior: "smooth" });
    }, 2600);
    return () => {
      clearInterval(id);
      row.removeEventListener("pointerdown", hold);
      row.removeEventListener("wheel", hold);
    };
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion() || window.matchMedia("(max-width: 899px)").matches) return;
      gsap.fromTo(
        ".acase__phones",
        { xPercent: 3 },
        { xPercent: -3, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 1 } }
      );
    },
    { scope: ref }
  );

  return (
    <section
      className={`acase acase--${index % 2 ? "b" : "a"}`}
      ref={ref}
      style={{ "--app": app.accent, "--app-tint": app.tint }}
      data-tone="light"
      aria-labelledby={`acase-${app.slug}`}
    >
      <div className="container">
        <div className="acase__head">
          <div className="acase__id">
            <p className="acase__index t-meta">
              <span>{String(index + 1).padStart(2, "0")}</span>
              {app.kind}
            </p>
            <h3 id={`acase-${app.slug}`} className="acase__name">
              {app.name}
            </h3>
            <p className="acase__sector">{app.sector}</p>
          </div>
          <div className="acase__about">
            <p className="acase__summary">{app.summary}</p>
            <div className="acase__foot">
              <ul role="list" className="acase__chips">
                {app.platforms.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <a
                className="acase__link"
                href={app.link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={
                  app.link.label === "Google Play"
                    ? `${app.name} on Google Play (opens in a new tab)`
                    : `Visit the ${app.name} website, ${app.link.label} (opens in a new tab)`
                }
                onClick={() => track("project_click", { project_name: app.name, link_url: app.link.href })}
              >
                {app.link.label}
                <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="acase__rail">
        <ul role="list" className="acase__phones" ref={rowRef} data-stagger="" aria-label={`${app.name} screens`}>
          {app.screens.map((src, k) => (
            <li key={src}>
              <Phone src={src} alt={app.alts?.[k] || `${app.name} app, screen ${k + 1}`} />
            </li>
          ))}
        </ul>
      </div>

      <div className="container">
        <ul role="list" className="acase__built" data-stagger="">
          {app.built.map((b) => (
            <li key={b}>
              <Check size={16} strokeWidth={2} aria-hidden="true" />
              {b}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Product design: frames from a Figma file, set like boards on a desk */
function DesignCase({ design }) {
  return (
    <section className="adesign" data-tone="dark" aria-labelledby={`ad-${design.slug}`}>
      <div className="container">
        <div className="adesign__head">
          <p className="kicker kicker--aqua t-meta">Product design</p>
          <h2 id={`ad-${design.slug}`} className="adesign__title">
            {design.name}
          </h2>
          <p className="adesign__lead">{design.summary}</p>
        </div>
        <ul role="list" className="adesign__frames" data-stagger="">
          {design.frames.map((src, k) => (
            <li key={src} className={`adesign__frame adesign__frame--${k + 1}`}>
              <img src={src} alt={`${design.name} design, frame ${k + 1}`} loading="lazy" decoding="async" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Apps() {
  usePageMeta({
    fullTitle: "Mobile App Portfolio | Healthcare & Education Apps | KY Creatives",
    description:
      "Explore mobile apps designed and developed by KY Creatives, including MaaCubs healthcare and Achievam exam preparation applications.",
    ogTitle: "Mobile App Portfolio | KY Creatives",
    ogDescription: "See mobile applications designed and developed by KY Creatives, with real app screens and feature highlights.",
    ogImage: "/og/kycreatives-app-portfolio.jpg",
    ogImageAlt: "MaaCubs and Achievam app screens, designed and developed by KY Creatives",
  });

  return (
    <>
      <JsonLd data={SCHEMA} />
      <PageHero
        theme="ink"
        breadcrumb={[
          { label: "Home", to: "/" },
          { label: "Our Work", to: "/portfolio" },
          { label: "Applications and Software" },
        ]}
        kickerTone="aqua"
        lines={["Apps people", "keep on their phone."]}
        lead="Explore mobile applications designed and developed by KY Creatives for healthcare, education and everyday needs. From user journeys and interface design to app development and release, we bring the complete product experience together."
        art={
          <>
            <Glow />
            <Orbits />
          </>
        }
        aside={<HeroPhones />}
        className="phero--apps"
      >
        <div className="phero__actions" data-reveal="up" data-delay="0.3">
          <Button href="#enquiry" variant="flame">
            Start your app
          </Button>
          <Button href="#apps" variant="ghost">
            See the apps
          </Button>
        </div>
        <ul role="list" className="afacts t-meta" data-reveal="up" data-delay="0.4">
          <li>
            <span>Live apps</span>
            MaaCubs and Achievam
          </li>
          <li>
            <span>Sectors</span>
            Healthcare and education
          </li>
          <li>
            <span>Delivered</span>
            Design to app release
          </li>
        </ul>
      </PageHero>

      <div className="aintro" id="apps">
        <div className="container aintro__inner">
          <SplitHeading as="h2" className="aintro__title" lines={["Real screens,", "from apps in use."]} />
          <div className="aintro__side">
            <p className="aintro__lead" data-reveal="up">
              Each app below is shown screen by screen, as its users see it, with the features we designed and built.
            </p>
            <p className="aintro__more" data-reveal="up">
              Looking for websites and online stores?{" "}
              <Link to="/portfolio" className="link-u">
                See our website portfolio
              </Link>
            </p>
          </div>
        </div>
      </div>

      {apps.map((a, k) => (
        <AppCase key={a.slug} app={a} index={k} />
      ))}

      {designs.map((d) => (
        <DesignCase key={d.slug} design={d} />
      ))}

      <QuickEnquiry
        source="Portfolio: Applications"
        kicker="Start your app"
        lines={["Have an app in mind?", "Let's build it right."]}
        lead="Tell us who the app is for and what it needs to do. We reply within 24 hours."
        theme="mobile"
        interest="Mobile application"
        anchor="enquiry"
      />
      <PartnersStrip />
      <ContactCTA lines={["Your app could", "be the next one."]} to="#enquiry" />
    </>
  );
}
