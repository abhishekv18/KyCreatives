import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import PageHero from "../ui/PageHero";
import Button from "../ui/Button";
import SplitHeading from "../ui/SplitHeading";
import Faq from "../ui/Faq";
import { services } from "../../data/services";
import { projectBySlug } from "../../data/projects";
import { apps } from "../../data/apps";
import PhoneFrame from "../ui/PhoneFrame";
import { serviceIcons } from "../ui/serviceIcons";
import QuickEnquiry from "../ui/QuickEnquiry";

const DARK = new Set(["ink", "violet"]);

/** Service page opener: a themed colour field, page-specific art and centrepiece. */
export function ServiceHero({ service, aside, art, theme = "cloud", focus = false, breadcrumb = false, start = "/contact" }) {
  const dark = DARK.has(theme);
  return (
    <PageHero
      theme={theme}
      breadcrumb={
        breadcrumb
          ? [{ label: "Home", to: "/" }, { label: "Services", to: "/#services" }, { label: service.name }]
          : undefined
      }
      kicker={focus ? `${service.name}, our focus area` : `Services / ${service.name}`}
      kickerTone={service.accent === "flame" ? undefined : service.accent}
      lines={service.hero.lines}
      lead={service.hero.lead}
      aside={aside}
      art={art}
      className={`shero shero--${service.slug}`}
    >
      <div className="phero__actions" data-reveal="up" data-delay="0.3">
        {start.startsWith("#") ? (
          <Button href={start} variant={dark ? "flame" : "primary"}>
            Start a project
          </Button>
        ) : (
          <Button to={start} variant={dark ? "flame" : "primary"}>
            Start a project
          </Button>
        )}
        <Button href="#offerings" variant="ghost">
          What we offer
        </Button>
      </div>
    </PageHero>
  );
}

// The consultation form under each service hero, in the page's accent, with
// designed slides on the laptop that match the service.
const ENQUIRY = {
  "web-apps-websites": {
    tone: "violet",
    theme: "web",
    interest: "Website",
    lines: ["Let's build a website that", "works for your business."],
    lead: "Tell us about your business, what your website needs to achieve and what you would like to improve. We’ll review your requirements and get back to you with a clear next step.",
  },
  d2c: { tone: "flame", theme: "d2c", interest: "E-commerce store" },
  "mobile-apps": {
    tone: "violet",
    theme: "mobile",
    interest: "Mobile application",
    lines: ["Let's bring your", "app idea to life."],
    lead: "Tell us about your app idea, the people it will serve and what you want it to achieve. We’ll review your requirements and get back to you with a clear next step.",
  },
  portals: {
    tone: "cobalt",
    theme: "portals",
    interest: "Custom software",
    lines: ["Let's build software", "around your business."],
    lead: "Tell us about the process you want to improve, the people who will use the system and the problem you need to solve. We’ll review your requirements and get back to you with a clear next step.",
  },
  marketing: { tone: "orange", theme: "marketing", interest: "Marketing" },
  "design-graphics": { tone: "cyan", theme: "design", interest: "Branding" },
};

export function ServiceEnquiry({ service }) {
  const e = ENQUIRY[service.slug] || ENQUIRY["web-apps-websites"];
  return (
    <QuickEnquiry
      source={service.name}
      tone={e.tone}
      theme={e.theme}
      interest={e.interest}
      {...(e.lines ? { lines: e.lines } : {})}
      {...(e.lead ? { lead: e.lead } : {})}
      anchor="consultation"
    />
  );
}

/** Numbered index of offerings. Rows fill with the page accent on hover. */
export function Offerings({ service, title, lead }) {
  return (
    <section id="offerings" className="offer section" data-tone="light" aria-labelledby="offer-title">
      <div className="container">
        <div className="offer__head">
          <p className="kicker t-meta">What we offer / {String(service.offerings.length).padStart(2, "0")}</p>
          <div id="offer-title">
            <SplitHeading className="offer__title" lines={title} />
          </div>
          {lead && (
            <p className="t-lead" data-reveal="up">
              {lead}
            </p>
          )}
        </div>
        <ol role="list" className="offer__list">
          {service.offerings.map((o, i) => (
            <li key={o.title} className="offer__row" data-reveal="up">
              <span className="offer__num t-meta" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="offer__name">{o.title}</h3>
              <div className="offer__body">
                <p>{o.body}</p>
                {o.scoped && <span className="tag tag--scoped">Scope confirmed per project</span>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Deliverables on a chosen colour field. */
export function Deliverables({ items, title = ["What you receive"], tone = "ink", aside }) {
  const dark = DARK.has(tone);
  return (
    <section
      className={`deliv section deliv--${tone} ${dark ? "on-dark" : ""} grain`}
      data-tone={dark ? "dark" : "light"}
      aria-labelledby="deliv-title"
    >
      <div className="container deliv__grid">
        <div className="deliv__intro">
          <p className="kicker t-meta">Deliverables</p>
          <div id="deliv-title">
            <SplitHeading className="deliv__title" lines={title} />
          </div>
          <p className="deliv__count" aria-hidden="true">
            {String(items.length).padStart(2, "0")}
          </p>
          {aside}
        </div>
        <ul role="list" className="deliv__list" data-stagger="">
          {items.map((d) => (
            <li key={d}>
              <span className="deliv__check" aria-hidden="true">
                <Check size={16} strokeWidth={2} />
              </span>
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const domainOf = (url) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

/** Real portfolio projects related to a service, staged on Ink. */
/** Case studies for apps and software: each app on a phone with its story. */
export function AppCases({ slugs, title = ["Case studies"], lead }) {
  const list = slugs.map((s) => apps.find((a) => a.slug === s)).filter(Boolean);
  const railRef = useRef(null);
  const drag = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const [current, setCurrent] = useState(0);
  if (!list.length) return null;
  // More than two apps: the cards sit in a row that scrolls sideways.
  const scroll = list.length > 2;

  const cards = () => [...(railRef.current?.querySelectorAll(".acases__item") || [])];
  const onRail = () => {
    const el = railRef.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    // the current card is the one whose left edge is nearest the rail's
    const left = el.getBoundingClientRect().left + parseFloat(getComputedStyle(el).paddingLeft || 0);
    let best = 0;
    let dist = Infinity;
    cards().forEach((c, i) => {
      const d = Math.abs(c.getBoundingClientRect().left - left);
      if (d < dist) {
        dist = d;
        best = i;
      }
    });
    if (el.scrollLeft + el.clientWidth > el.scrollWidth - 8) best = list.length - 1;
    setCurrent(best);
  };
  const goTo = (i) => {
    const el = railRef.current;
    const card = cards()[i];
    if (!el || !card) return;
    const pad = parseFloat(getComputedStyle(el).paddingLeft || 0);
    el.scrollTo({ left: card.offsetLeft - pad, behavior: "smooth" });
  };
  const step = (dir) => goTo(Math.min(list.length - 1, Math.max(0, current + dir)));

  // Mouse: drag the row sideways. Touch and trackpads scroll it natively.
  const onDown = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = railRef.current;
    drag.current = { x: e.clientX, left: el.scrollLeft, moved: false };
    el.classList.add("is-dragging");
  };
  const onMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) d.moved = true;
    railRef.current.scrollLeft = d.left - dx;
  };
  const onUp = () => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    const el = railRef.current;
    el.classList.remove("is-dragging");
    if (d.moved) {
      // settle on the nearest card, and do not follow a link the drag ended on
      const stop = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
      };
      el.addEventListener("click", stop, { capture: true, once: true });
      setTimeout(() => el.removeEventListener("click", stop, { capture: true }), 0);
      onRail();
    }
  };

  return (
    <section className="acases section on-dark" data-tone="dark" aria-labelledby="acases-title">
      <div className="container">
        <div className="rwork__head">
          <p className="kicker kicker--aqua t-meta">Case studies</p>
          <div id="acases-title">
            <SplitHeading className="rwork__title" lines={title} />
          </div>
          {lead && (
            <p className="rwork__lead" data-reveal="up">
              {lead}
            </p>
          )}
        </div>
        {scroll && (
          <div className="acases__nav">
            <p className="acases__count t-meta" aria-live="polite">
              <b>{String(current + 1).padStart(2, "0")}</b> / {String(list.length).padStart(2, "0")}
              <span className="acases__now">{list[current]?.name}</span>
            </p>
            <div className="acases__dots" role="group" aria-label="Choose an app">
              {list.map((a, i) => (
                <button
                  key={a.slug}
                  type="button"
                  className="acases__dot"
                  aria-label={a.name}
                  aria-current={i === current ? "true" : undefined}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
            <div className="acases__arrows">
              <button type="button" className="acases__arrow" onClick={() => step(-1)} disabled={edge.start} aria-label="Previous app">
                <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" style={{ transform: "scaleX(-1)" }} />
              </button>
              <button type="button" className="acases__arrow" onClick={() => step(1)} disabled={edge.end} aria-label="Next app">
                <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
        <div
          className={scroll ? `acases__rail${edge.end ? " is-end" : ""}${edge.start ? "" : " is-moved"}` : undefined}
          ref={scroll ? railRef : undefined}
          onScroll={scroll ? onRail : undefined}
          onPointerDown={scroll ? onDown : undefined}
          onPointerMove={scroll ? onMove : undefined}
          onPointerUp={scroll ? onUp : undefined}
          onPointerLeave={scroll ? onUp : undefined}
          onKeyDown={
            scroll
              ? (e) => {
                  if (e.target !== e.currentTarget) return;
                  const dir = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
                  if (!dir) return;
                  e.preventDefault();
                  step(dir);
                }
              : undefined
          }
          tabIndex={scroll ? 0 : undefined}
          role={scroll ? "region" : undefined}
          aria-label={scroll ? "App case studies, scrolls sideways" : undefined}
        >
        <ul role="list" className={`acases__list${scroll ? " acases__list--scroll" : ""}`}>
          {list.map((a) => (
            <li key={a.slug} className="acases__item" data-reveal="up">
              <div className="acases__phone">
                <PhoneFrame
                  src={a.screens[a.slug === "maacubs" ? 1 : 0]}
                  alt={`${a.name} ${a.kind.toLowerCase()} screen on a phone`}
                />
                {/* a lone case study shows a second screen, fanned behind the first */}
                {list.length === 1 && a.screens[1] && (
                  <div className="acases__phone-b" aria-hidden="true">
                    <PhoneFrame src={a.screens[a.slug === "maacubs" ? 2 : 1]} alt="" />
                  </div>
                )}
              </div>
              <div className="acases__body">
                <p className="acases__sector t-meta">
                  {a.kind} / {a.sector}
                </p>
                <h3 className="acases__name">
                  <Link to="/portfolio/apps">{a.name}</Link>
                </h3>
                <p className="acases__summary">{a.summary}</p>
                <ul role="list" className="acases__built">
                  {a.built.map((b) => (
                    <li key={b}>
                      <Check size={15} strokeWidth={2} aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="acases__links">
                  <Link to="/portfolio/apps" className="acases__link">
                    See the full case study<span className="sr-only">: {a.name}</span>
                    <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                  {list.length === 1 && a.link && (
                    <a className="acases__store" href={a.link.href} target="_blank" rel="noopener noreferrer">
                      {a.link.label === "Google Play" ? "Get it on Google Play" : `Visit ${a.link.label}`}
                      <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
        </div>
      </div>
    </section>
  );
}

/**
 * A web platform shown as one large browser window with a tab for each
 * screen, so every screen is shown big enough to read. The story sits above
 * it. Shares the case-study card styles with AppCases.
 */
export function PortalCase({ item, title = ["Case studies"], lead }) {
  const [active, setActive] = useState(0);
  const tabsRef = useRef(null);
  const screen = item.screens[active];

  // Arrow keys move between the screen tabs (WAI-ARIA tabs pattern).
  const onKey = (e) => {
    const n = item.screens.length;
    let next = null;
    if (e.key === "ArrowRight") next = (active + 1) % n;
    else if (e.key === "ArrowLeft") next = (active - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabsRef.current?.querySelectorAll("[role=tab]")[next]?.focus();
  };

  return (
    <section className="acases section on-dark" data-tone="dark" aria-labelledby="pcase-title">
      <div className="container">
        <div className="rwork__head">
          <p className="kicker kicker--aqua t-meta">Case study</p>
          <div id="pcase-title">
            <SplitHeading className="rwork__title" lines={title} />
          </div>
          {lead && (
            <p className="rwork__lead" data-reveal="up">
              {lead}
            </p>
          )}
        </div>

        <article className="pcase" data-reveal="up">
          <div className="pcase__story">
            <div className="pcase__intro">
              <p className="acases__sector t-meta">
                {item.kind} / {item.sector}
              </p>
              <h3 className="acases__name">
                <Link to={item.to}>{item.name}</Link>
              </h3>
              <p className="acases__summary">{item.summary}</p>
              <div className="acases__links">
                <Link to={item.to} className="acases__link">
                  See it in our portfolio<span className="sr-only">: {item.name}</span>
                  <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                </Link>
                <a className="acases__store" href={item.link.href} target="_blank" rel="noopener noreferrer">
                  Visit {item.link.label}
                  <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
            <ul role="list" className="acases__built pcase__built">
              {item.built.map((b) => (
                <li key={b}>
                  <Check size={15} strokeWidth={2} aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          </div>

          <div className="pcase__viewer">
            <div className="pcase__tabs" role="tablist" aria-label={`${item.name} screens`} ref={tabsRef} onKeyDown={onKey}>
              {item.screens.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  role="tab"
                  id={`pcase-tab-${i}`}
                  aria-selected={i === active}
                  aria-controls="pcase-panel"
                  tabIndex={i === active ? 0 : -1}
                  className="pcase__tab"
                  onClick={() => setActive(i)}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <figure className="pcase__win" id="pcase-panel" role="tabpanel" aria-labelledby={`pcase-tab-${active}`}>
              <span className="pcase__bar" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>
                  {item.windowTitle} <b>/ {screen.label}</b>
                </span>
              </span>
              <div className="pcase__screens">
                {item.screens.map((s, i) => (
                  <img
                    key={s.src}
                    src={s.src}
                    srcSet={`${s.src} 720w, ${s.src.replace("-sm.webp", ".webp")} 1280w`}
                    sizes="(min-width: 1280px) 1200px, 94vw"
                    alt={i === active ? s.alt : ""}
                    aria-hidden={i === active ? undefined : "true"}
                    className={i === active ? "is-active" : undefined}
                    width="720"
                    height="390"
                    loading="lazy"
                    decoding="async"
                  />
                ))}
              </div>
            </figure>
          </div>
        </article>
      </div>
    </section>
  );
}

export function RelatedWork({ slugs, title = ["Work in this area"], lead }) {
  if (!slugs?.length) return null;
  return (
    <section className="rwork section on-dark" data-tone="dark" aria-labelledby="rwork-title">
      <div className="container">
        <div className="rwork__head">
          <p className="kicker kicker--aqua t-meta">Selected work</p>
          <div id="rwork-title">
            <SplitHeading className="rwork__title" lines={title} />
          </div>
          {lead && (
            <div className="rwork__side" data-reveal="up">
              <p className="rwork__lead">{lead}</p>
              <Link to="/portfolio" className="rwork__all">
                View the full website portfolio
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
        <ul role="list" className="rwork__list">
          {slugs.map((slug, i) => {
            const p = projectBySlug[slug];
            return (
              <li key={slug} className={`rwork__item rwork__item--${(i % 3) + 1} rwork__item--${slug}`} data-reveal="rise">
                <figure>
                  <div className="rwork__img">
                    <img
                      src={p.image}
                      alt={`${p.name} ${p.kind === "E-commerce store" ? "online store" : "website"}: home page screenshot`}
                      loading="lazy"
                      decoding="async"
                      width="520"
                      height="650"
                    />
                  </div>
                  <figcaption>
                    <h3 className="rwork__name">
                      {p.liveUrl ? (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${p.name} website (opens in a new tab)`}
                        >
                          {p.name}
                        </a>
                      ) : (
                        p.name
                      )}
                    </h3>
                    <span className="rwork__sector">{p.sector}</span>
                    {p.liveUrl && (
                      <a
                        className="rwork__link"
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${p.name} at ${domainOf(p.liveUrl)} (opens in a new tab)`}
                      >
                        {domainOf(p.liveUrl)}
                        <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )}
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function ServiceFaq({ faqs }) {
  return (
    <section className="sfaq section" data-tone="light" aria-labelledby="sfaq-title">
      <div className="container sfaq__grid">
        <div className="sfaq__intro">
          <p className="kicker t-meta">Questions</p>
          <h2 id="sfaq-title" className="sfaq__title" data-reveal="up">
            Asked before we start.
          </h2>
          <p className="t-muted" data-reveal="up">
            Something else on your mind?{" "}
            <Link to="/contact" className="link-u">
              Ask us directly
            </Link>
          </p>
        </div>
        <div data-reveal="up">
          <Faq items={faqs} />
        </div>
      </div>
    </section>
  );
}

/** The other five services as a large typographic index. */
export function OtherServices({ current }) {
  const others = services.filter((s) => s.slug !== current);
  return (
    <nav className="others" data-tone="light" aria-label="Other services">
      <div className="container">
        <h2 className="kicker t-meta others__title">Other services</h2>
        <ul role="list" className="others__list">
          {others.map((s) => {
            const Icon = serviceIcons[s.slug];
            return (
              <li key={s.slug}>
                <Link to={s.path}>
                  <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                  <span className="others__name">{s.name}</span>
                  <span className="others__short">{s.short}</span>
                  <ArrowRight className="others__arrow" size={22} strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
