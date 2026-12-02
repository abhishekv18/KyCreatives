import { useRef } from "react";
import { Link } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import { ArrowRight, MessageSquareText, Users, MonitorCheck, Clock, PenTool, Code2, TrendingUp } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import PageHero from "../components/ui/PageHero";
import SplitHeading from "../components/ui/SplitHeading";
import ContactCTA from "../components/ui/ContactCTA";
import PartnersStrip from "../components/ui/PartnersStrip";
import { ConceptLabel } from "../components/visuals/Visuals";
import { services } from "../data/services";
import { projectBySlug } from "../data/projects";
import { testimonials } from "../data/testimonials";
import { company } from "../data/site";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../lib/motion";
import { Glow, Guides } from "../components/art/Art";
import { projects } from "../data/projects";

// From the brand guidelines: "Brand essence, what we are, in five lines".
const ESSENCE = [
  ["What we are", "An international digital development partner for e-commerce, mobile apps and custom software."],
  ["Who we serve", "Ambitious businesses worldwide, from online brands to companies that run on their own software."],
  ["Purpose", "To build software that lets businesses grow without limits."],
  ["Promise", "Every product we ship launches fast and scales cleanly."],
];

const WAYS = [
  {
    icon: Users,
    title: "One team, start to finish",
    body: "The people who design your product are the people who build it. Decisions are made together, not passed along.",
  },
  {
    icon: MessageSquareText,
    title: "Plain words",
    body: "We explain options and trade-offs in plain language, so you can make decisions without a glossary.",
  },
  {
    icon: MonitorCheck,
    title: "Working builds over slides",
    body: "We show progress as something you can click and test, and we let the finished product make the case.",
  },
  {
    icon: Clock,
    title: "Across time zones",
    body: "Written updates, shared boards and calls planned around your working hours, wherever you are.",
  },
];

/* Hero centrepiece: a concept "About us" screen for KY Creatives, on one phone */
function HeroVisual() {
  return (
    <figure className="ahero">
      <div className="ahero__glow" aria-hidden="true" />
      <div className="mock mock-phone ahero__phone" aria-hidden="true" data-reveal="up">
        <div className="mock-phone__notch" />
        <div className="mock-phone__screen ahero__screen">
          <div className="mock-phone__status t-meta">
            <span>9:41</span>
            <span>●●●</span>
          </div>
          <div className="ahero__top">
            <img src="/brand/ky-flame-icon.png" alt="" width="28" height="28" />
            <span>About us</span>
          </div>
          <p className="ahero__title">
            What we create
            <br />
            is <em>business.</em>
          </p>
          <div className="ahero__facts">
            <span>
              <strong>{company.foundedYear}</strong>Founded
            </span>
            <span>
              <strong>3</strong>Services
            </span>
            <span>
              <strong>Global</strong>Clients
            </span>
          </div>
          <ul className="ahero__list">
            {[
              [PenTool, "E-commerce", "Shopify and custom stores"],
              [Code2, "Mobile apps", "iOS, Android and cross-platform"],
              [TrendingUp, "Custom software", "CRM, ERP, SaaS and portals"],
            ].map(([Icon, t, d]) => (
              <li key={t}>
                <i>
                  <Icon size={14} strokeWidth={1.75} />
                </i>
                <span>
                  <b>{t}</b>
                  {d}
                </span>
              </li>
            ))}
          </ul>
          <div className="ahero__more">
            <div className="ahero__work">
              <p className="ahero__sub">
                <span>Recent work</span>
                <span>See all</span>
              </p>
              <div className="ahero__thumbs">
                {["rugsandroses", "thedecorshed", "thelabelbysiya"].map((s) => (
                  <img key={s} src={`/images/work/${s}-wide-sm.webp`} alt="" loading="lazy" decoding="async" />
                ))}
              </div>
            </div>
            <div className="ahero__rate">
              <span className="ahero__stars">★★★★★</span>
              <span>
                <b>5.0</b> client rating
              </span>
            </div>
          </div>
          <span className="ahero__cta">
            Start a project <ArrowRight size={13} strokeWidth={2} />
          </span>
        </div>
      </div>
      <figcaption>
        <ConceptLabel tone="dark">Concept screen</ConceptLabel>
      </figcaption>
    </figure>
  );
}

// Figures for the "What we do" column, all derived from the site's own data.
const FIGURES = [
  [`${new Date().getFullYear() - company.foundedYear}+`, "Years designing and building"],
  ["1000+", "Projects delivered by our team"],
  ["100%", "In-house design and engineering"],
  ["24h", "First reply to every enquiry"],
];

// The kinds of website in the portfolio.
const KINDS = [
  ["E-commerce", "Online stores for brands and B2B"],
  ["Business", "Business and agency websites"],
  ["Platforms", "Platforms and news portals"],
  ["Non-profit", "Non-profits and organisations"],
];

// The first ten websites, in the order of KY Creatives own list.
const STRIP = projects.slice(0, 10).map((p) => p.slug);

/*
  Selected work: the section pins and the row of sites scrolls sideways with
  the page, so every project passes through view before the page moves on.
  With reduced motion it is a plain, swipeable row instead.
*/
function WorkStrip() {
  const ref = useRef(null);
  // Pinned only on landscape screens; portrait screens (phones, phones in
  // desktop mode, portrait tablets) get a swipeable row sized to the content.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add("(orientation: landscape) and (min-width: 768px)", () => {
        const track = ref.current.querySelector(".astrip__track");
        const viewport = ref.current.querySelector(".astrip__viewport");
        const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: () => "+=" + distance(),
            pin: true,
            anticipatePin: 1,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );
  return (
    <section className="astrip" ref={ref} data-tone="light" aria-labelledby="astrip-title">
      <div className="container astrip__head">
        <h2 id="astrip-title" className="kicker t-meta">
          Selected work
        </h2>
      </div>
      <div className="astrip__viewport">
        <ol role="list" className="astrip__track">
          {STRIP.map((slug) => {
            const p = projectBySlug[slug];
            return (
              <li key={slug} className="astrip__item">
                <figure>
                  <img src={p.image} alt={`${p.name} website`} loading="lazy" width="520" height="650" />
                  <figcaption>
                    <span className="astrip__name">{p.name}</span>
                    <span className="astrip__sector t-meta">{p.sector}</span>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/*
  Brand essence: the intro stays in view on wide screens with a large numeral
  that follows the statement being read; the others ease back slightly.
*/
function Essence() {
  const ref = useRef(null);
  const numRef = useRef(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const rows = gsap.utils.toArray(".essence__row", ref.current);
      const setActive = (i) => {
        rows.forEach((r, j) => r.classList.toggle("is-active", j === i));
        if (numRef.current) numRef.current.textContent = String(i + 1).padStart(2, "0");
      };
      ref.current.classList.add("is-tracking");
      setActive(0);
      rows.forEach((row, i) => {
        ScrollTrigger.create({
          trigger: row,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActive(i),
        });
      });
    },
    { scope: ref }
  );
  return (
    <section className="essence section" ref={ref} data-tone="light" aria-labelledby="essence-title">
      <div className="container essence__grid">
        <div className="intro essence__intro">
          <p className="kicker t-meta">What we stand for</p>
          <div id="essence-title">
            <SplitHeading className="about__h" lines={["What we create", "is business."]} />
          </div>
          <p className="t-muted essence__note" data-reveal="up">
            Our brand essence in four lines. It is how we choose projects, and how we judge our own work.
          </p>
          <p className="essence__big" aria-hidden="true">
            <span ref={numRef}>01</span>
            <small>/ {String(ESSENCE.length).padStart(2, "0")}</small>
          </p>
        </div>
        <dl className="essence__list">
          {ESSENCE.map(([term, def], i) => (
            <div className="essence__row" key={term} data-reveal="up">
              <dt className="t-meta">
                <span className="essence__n">{String(i + 1).padStart(2, "0")}</span>
                {term}
              </dt>
              <dd>{def}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default function About() {
  usePageMeta({
    title: "About KY Creatives",
    description:
      "KY Creatives is an international digital development partner, based in Mathura, building e-commerce platforms, mobile apps and custom software for businesses worldwide since 2019.",
  });
  const quote = testimonials[1];

  return (
    <>
      <PageHero
        theme="ink"
        kicker="About KY Creatives"
        kickerTone="aqua"
        lines={["Engineers with", "a designer's eye."]}
        lead={company.boilerplate}
        art={
          <>
            <Glow />
            <Guides tone="dark" />
          </>
        }
        aside={<HeroVisual />}
      >
        <ul role="list" className="afacts t-meta" data-reveal="up" data-delay="0.3">
          <li>
            <span>Projects delivered</span>
            1000+
          </li>
          <li>
            <span>What we build</span>
            Websites, stores and apps
          </li>
          <li>
            <span>First reply</span>
            Within 24 hours
          </li>
        </ul>
      </PageHero>

      <section className="astory section" data-tone="light" aria-labelledby="astory-title">
        <div className="container astory__grid">
          <div className="astory__side">
            <h2 id="astory-title" className="kicker t-meta" data-reveal="fade">
              Our story
            </h2>
            <p className="astory__where t-meta" data-reveal="fade">
              Based in {company.address.short}. Working with clients worldwide.
            </p>
          </div>
          <div className="astory__body">
            <p className="astory__big" data-reveal="up">
              We started in {company.foundedYear} as a web design and development team in India.
            </p>
            <div className="astory__cols prose" data-reveal="up" data-delay="0.1">
              <p>
                Since then we have worked with customers of every size, from a single retailer to multinational
                companies, on their websites, applications and marketing. Our portfolio spans online stores, company
                websites, portals, news platforms and non-profits, for clients at home and overseas.
              </p>
              <p>
                Today we work as an international digital development partner, focused on three things: e-commerce
                development, mobile application development and custom software development.
              </p>
            </div>
            <div className="astory__kinds">
              <p className="astory__kinds-title t-meta" data-reveal="fade">
                The work so far
              </p>
              <ul role="list" className="astory__kinds-list" data-stagger="">
                {KINDS.map(([kind, label]) => (
                  <li key={label}>
                    <strong>{kind}</strong>
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <WorkStrip />

      <Essence />

      <section className="ways section on-dark grain" data-tone="dark" aria-labelledby="ways-title">
        <div className="container">
          <div className="intro intro--split">
            <p className="kicker kicker--aqua t-meta">How we work with you</p>
            <div className="intro">
              <div id="ways-title">
                <SplitHeading className="about__h" lines={["Partners,", "not vendors."]} />
              </div>
            </div>
            <p className="t-lead" data-reveal="up">
              Good products come from close collaboration. These are the habits we bring to every project, whatever its
              size.
            </p>
          </div>
          <ul role="list" className="ways__list" data-stagger="">
            {WAYS.map(({ icon: Icon, title, body }) => (
              <li key={title}>
                <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                <h3 className="t-h3">{title}</h3>
                <p className="t-muted">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="acap section" data-tone="light" aria-labelledby="acap-title">
        <div className="container acap__grid">
          <div className="intro acap__intro">
            <p className="kicker kicker--dusk t-meta">What we do</p>
            <div id="acap-title">
              <SplitHeading className="about__h" lines={["Design and engineering,", "in one place."]} />
            </div>
            <p className="t-muted" data-reveal="up">
              Each service has its own page with what is included and how a project runs.
            </p>
            <dl className="acap__figs" data-stagger="">
              {FIGURES.map(([value, label]) => (
                <div key={label} className="acap__fig">
                  <dt className="t-meta">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ul role="list" className="acap__list">
            {services.map((s) => (
              <li key={s.slug} data-reveal="up">
                <Link to={s.path} className="acap__item">
                  <span className="acap__name">{s.name}</span>
                  <span className="t-muted">{s.short}</span>
                  <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" className="acap__arrow" />
                </Link>
              </li>
            ))}
            <li className="acap__help" data-reveal="up">
              <div>
                <p className="acap__help-title">Not sure which one you need?</p>
                <p className="acap__help-text">
                  Tell us what the business needs to do. We will suggest the right mix and reply within 24 hours.
                </p>
              </div>
              <Link to="/contact" className="acap__help-btn">
                Talk to us
                <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="aquote section" data-tone="light" aria-labelledby="aquote-title">
        <div className="container aquote__grid">
          <div className="aquote__side">
            <h2 id="aquote-title" className="kicker kicker--dusk t-meta">
              From a client
            </h2>
            <div className="aquote__by" data-reveal="up">
              <span className="aquote__avatar" aria-hidden="true">
                {quote.name
                  .split(/\s+/)
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 2)}
              </span>
              <span className="aquote__who">
                <span className="aquote__name">{quote.name}</span>
                <span className="aquote__co t-meta">{quote.company}</span>
              </span>
            </div>
          </div>
          <figure className="aquote__fig" data-reveal="up">
            <span className="aquote__mark" aria-hidden="true">
              &ldquo;
            </span>
            <blockquote>
              <p>{quote.quote}</p>
            </blockquote>
            <figcaption className="sr-only">
              {quote.name}, {quote.company}
            </figcaption>
            <div className="aquote__links">
              <Link to="/#work" className="link-u">
                See selected work
                <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <Link to="/contact" className="link-u">
                Start a project
                <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </figure>
        </div>
      </section>

      <PartnersStrip />
      <ContactCTA lines={["Let's talk about", "your next build."]} />
    </>
  );
}
