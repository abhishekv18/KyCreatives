import { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, X, ArrowRight, ArrowUpRight, ArrowDown, Globe, Smartphone } from "lucide-react";
import Logo from "../ui/Logo";
import { services } from "../../data/services";
import { company } from "../../data/site";
import { serviceIcons } from "../ui/serviceIcons";
import { lockScroll, getLenis } from "../../lib/smooth";
import { whenReady } from "../../lib/motion";

/*
  Scroll state. The header never hides: at the top of a page it sits open on
  the page; once scrolled it lifts into a floating frosted capsule. It also reads
  the tone of the section beneath it (sections declare data-tone="dark", or
  "color" for saturated light fields) so it keeps its contrast.
*/
function useHeaderState(pathname, headerRef) {
  const [scrolled, setScrolled] = useState(false);
  const [tone, setTone] = useState("light");

  useEffect(() => {
    let ticking = false;
    const readTone = () => {
      const stack = document.elementsFromPoint(window.innerWidth / 2, 32);
      const under = stack.find((el) => !el.closest(".site-header, .loader"));
      const zone = under?.closest("[data-tone]");
      const t = zone?.dataset.tone;
      setTone(t === "dark" || t === "color" ? t : "light");
    };
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      readTone();
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    // Re-read after the new route has painted, and once the intro loader has gone.
    const t = setTimeout(update, 60);
    let live = true;
    whenReady().then(() => setTimeout(() => live && update(), 50));
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // Lazy routes paint after this effect runs; re-read when the page content changes size.
    const ro = new ResizeObserver(onScroll);
    ro.observe(document.body);
    return () => {
      live = false;
      clearTimeout(t);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname, headerRef]);

  return { scrolled, tone };
}

/* Local time in Mathura: a small, true detail for an international team. */
const timeFormat = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });
// function StudioClock() {
//   const [now, setNow] = useState(() => timeFormat.format(new Date()));
//   useEffect(() => {
//     const id = setInterval(() => setNow(timeFormat.format(new Date())), 20000);
//     return () => clearInterval(id);
//   }, []);
//   return (
//     <p className="site-header__clock t-meta">
//       <span className="site-header__clock-dot" aria-hidden="true" />
//       Gurugram <span className="site-header__clock-time">{now}</span> IST
//     </p>
   
//   );
// }
function StudioClock() {
  return null;
}
/* A soft highlight that glides to whichever link is hovered or focused. */
function useNavIndicator(listRef) {
  const move = useCallback(
    (e) => {
      const list = listRef.current;
      const item = e.target.closest?.(".nav__link");
      if (!list || !item) return;
      const l = list.getBoundingClientRect();
      const r = item.getBoundingClientRect();
      list.style.setProperty("--ix", `${r.left - l.left}px`);
      list.style.setProperty("--iw", `${r.width}px`);
      list.classList.add("has-indicator");
    },
    [listRef]
  );
  const hide = useCallback(() => listRef.current?.classList.remove("has-indicator"), [listRef]);
  return { move, hide };
}

// One brand colour per service, used as a soft tint behind its icon.
const MENU_TONE = {
  d2c: "flame",
  "web-apps-websites": "violet",
  "mobile-apps": "cyan",
  portals: "cobalt",
  marketing: "orange",
  "design-graphics": "magenta",
};

const PORTFOLIO_LINKS = [
  {
    key: "websites",
    path: "/portfolio",
    name: "Websites and E-commerce stores",
    short_name: "Websites & Stores",
    short: "Online stores, company websites and platforms, live to visit.",
    Icon: Globe,
    hue: "violet",
  },
  {
    key: "apps",
    path: "/portfolio/apps",
    name: "Applications and Software",
    short_name: "Apps & Software",
    short: "Mobile apps and product design, screen by screen.",
    Icon: Smartphone,
    hue: "cobalt",
  },
];

// The three services in the primary navigation, in this order
const SERVICE_LINKS = services.map((s) => ({
  key: s.slug,
  path: s.path,
  name: s.navLabel,
  short: s.short,
  Icon: serviceIcons[s.slug],
  hue: MENU_TONE[s.slug],
}));

// after the two dropdowns, in this order on desktop and phone
const PAGE_LINKS = [
  ["/partners", "Partners"],
  ["/about", "About"],
  ["/contact", "Contact"],
];


/** A header dropdown: the services list, and the two portfolios. */
function NavMenu({ id, label, base, items, kicker, aside, compact = false }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const btnRef = useRef(null);
  const closeTimer = useRef();
  const location = useLocation();
  const active = location.pathname.startsWith(base);

  const linkEls = () => Array.from(wrapRef.current?.querySelectorAll(".svc-menu__link") || []);
  const focusItem = (i) => {
    const list = linkEls();
    if (!list.length) return;
    list[(i + list.length) % list.length].focus();
  };

  // Close when the route changes (adjusting state during render, no effect needed).
  const [path, setPath] = useState(location.pathname);
  if (path !== location.pathname) {
    setPath(location.pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onDoc = (e) => {
      if (!wrapRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDoc);
    return () => document.removeEventListener("pointerdown", onDoc);
  }, [open]);

  const onButtonKey = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      requestAnimationFrame(() => focusItem(0));
    }
  };

  const onPanelKey = (e) => {
    const list = linkEls();
    const i = list.indexOf(document.activeElement);
    if (i === -1) return;
    const map = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (e.key in map) {
      e.preventDefault();
      focusItem(i + map[e.key]);
    } else if (e.key === "Home") {
      e.preventDefault();
      focusItem(0);
    } else if (e.key === "End") {
      e.preventDefault();
      focusItem(list.length - 1);
    }
  };

  const onWrapKey = (e) => {
    if (e.key === "Escape" && open) {
      setOpen(false);
      btnRef.current?.focus();
    }
  };

  const hoverCapable = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  return (
    <div
      className={`svc ${compact ? "svc--compact" : ""} ${open ? "is-open" : ""}`}
      ref={wrapRef}
      onKeyDown={onWrapKey}
      onMouseEnter={() => {
        if (!hoverCapable()) return;
        clearTimeout(closeTimer.current);
        setOpen(true);
      }}
      onMouseLeave={() => {
        if (!hoverCapable()) return;
        closeTimer.current = setTimeout(() => setOpen(false), 180);
      }}
      onBlur={(e) => {
        if (!wrapRef.current.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={btnRef}
        className={`nav__link svc__btn ${active ? "is-active" : ""}`}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onButtonKey}
      >
        {label}
        <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" className="svc__chev" />
      </button>
      <div id={id} className="svc-menu" hidden={!open} onKeyDown={onPanelKey}>
        <div className="svc-menu__inner">
          <div className="svc-menu__main">
            <p className="svc-menu__kicker t-meta">{kicker}</p>
            <ul role="list" className="svc-menu__grid">
              {items.map(({ key, path, name, short, Icon, hue, focus, preview }) => (
                <li key={key}>
                  <Link
                    className={`svc-menu__link ${preview ? "svc-menu__link--card" : ""} ${location.pathname === path ? "is-current" : ""}`}
                    data-hue={hue}
                    to={path}
                    onClick={() => setOpen(false)}
                  >
                    {preview && (
                      <span className={`svc-menu__preview svc-menu__preview--${key}`} aria-hidden="true">
                        <img src={preview} alt="" loading="lazy" decoding="async" />
                      </span>
                    )}
                    <span className="svc-menu__icon" aria-hidden="true">
                      <Icon size={18} strokeWidth={1.6} />
                    </span>
                    <span className="svc-menu__text">
                      <span className="svc-menu__name">
                        {name}
                        {focus && <span className="svc-menu__focus t-meta">Focus</span>}
                      </span>
                      <span className="svc-menu__desc">{short}</span>
                    </span>
                    <ArrowUpRight className="svc-menu__go" size={16} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="svc-menu__side">
            <p className="svc-menu__kicker t-meta">{aside.kicker}</p>
            <p className="svc-menu__lede">{aside.lede}</p>
            {aside.sub && <p className="svc-menu__sub">{aside.sub}</p>}
            <Link to={aside.to || "/contact"} className="svc-menu__cta" onClick={() => setOpen(false)}>
              <span>{aside.cta || "Start a project"}</span>
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
            <p className="svc-menu__note t-meta">
              <span aria-hidden="true" className="svc-menu__dot" />
              {aside.note || "First reply within 24 hours"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Partners page: the header's call to action is the application form */
const isPartners = (pathname) => pathname.replace(/\/$/, "") === "/partners";

function goToApply(e, before) {
  e.preventDefault();
  before?.();
  // after the phone menu has closed and unlocked scrolling
  setTimeout(() => {
    const el = document.getElementById("apply");
    if (!el) return;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(el, { offset: -24 });
    else el.scrollIntoView({ behavior: "smooth" });
  }, before ? 380 : 0);
}

function MobileMenu({ open, onClose }) {
  const { pathname } = useLocation();
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const panel = panelRef.current;
    const focusables = () =>
      Array.from(panel.querySelectorAll("a[href], button:not([disabled])")).filter((el) => el.offsetParent !== null);
    requestAnimationFrame(() => focusables()[0]?.focus());
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const list = focusables();
        const first = list[0];
        const last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [open, onClose]);

  return (
    <div
      ref={panelRef}
      id="mobile-menu"
      className={`mnav on-dark ${open ? "is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      hidden={!open}
    >
      <div className="mnav__top">
        <Logo size={20} onClick={onClose} />
        <button className="icon-btn mnav__close" onClick={onClose} aria-label="Close menu">
          <X size={24} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
      <nav className="mnav__body container" aria-label="Mobile">
        <ul role="list" className="mnav__main mnav__main--home">
          <li style={{ "--i": 0 }}>
            <NavLink to="/" end onClick={onClose}>
              <span>Home</span>
              <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </NavLink>
          </li>
        </ul>

        <p className="mnav__label t-meta">Services</p>
        <ul role="list" className="mnav__svc">
          {SERVICE_LINKS.map(({ key, path, name, Icon, hue }, i) => (
            <li key={key} style={{ "--i": i }}>
              <NavLink to={path} onClick={onClose} data-hue={hue}>
                <span className="mnav__svc-icon" aria-hidden="true">
                  <Icon size={16} strokeWidth={1.6} />
                </span>
                <span>{name}</span>
              </NavLink>
            </li>
          ))}
        </ul>

        <p className="mnav__label t-meta">Our Work</p>
        <ul role="list" className="mnav__svc">
          {PORTFOLIO_LINKS.map(({ key, path, short_name, Icon, hue }, i) => (
            <li key={key} style={{ "--i": i + 4 }}>
              <NavLink to={path} end onClick={onClose} data-hue={hue}>
                <span className="mnav__svc-icon" aria-hidden="true">
                  <Icon size={16} strokeWidth={1.6} />
                </span>
                <span>{short_name}</span>
              </NavLink>
            </li>
          ))}
        </ul>

        <ul role="list" className="mnav__main mnav__main--pages">
          {PAGE_LINKS.map(([to, label], i) => (
            <li key={to} style={{ "--i": i + 6 }}>
              <NavLink to={to} onClick={onClose}>
                <span>{label}</span>
                <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="mnav__foot">
          {isPartners(pathname) ? (
            <a href="#apply" className="btn btn--light mnav__cta mnav__cta--apply" onClick={(e) => goToApply(e, onClose)}>
              <span>Apply now</span>
              <ArrowDown className="btn__icon" size={18} strokeWidth={1.75} aria-hidden="true" />
            </a>
          ) : (
            <Link to="/contact" className="btn btn--light mnav__cta" onClick={onClose}>
              <span>Start a project</span>
              <ArrowUpRight className="btn__icon" size={18} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          )}
          <div className="mnav__contact">
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <a href={company.phoneHref}>{company.phoneDisplay}</a>
          </div>
          <StudioClock />
        </div>
      </nav>
    </div>
  );
}

export default function Header() {
  const location = useLocation();
  const headerRef = useRef(null);
  const listRef = useRef(null);
  const { scrolled, tone } = useHeaderState(location.pathname, headerRef);
  const { move, hide } = useNavIndicator(listRef);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    requestAnimationFrame(() => toggleRef.current?.focus());
  }, []);

  const [path, setPath] = useState(location.pathname);
  if (path !== location.pathname) {
    setPath(location.pathname);
    setMenuOpen(false);
  }

  return (
    <>
      <header ref={headerRef} className={`site-header tone-${tone} ${scrolled ? "is-scrolled" : ""}`}>
        <div className="site-header__inner">
          <Logo size={22} className="site-header__logo" />
          <nav className="nav" aria-label="Main">
            <ul
              role="list"
              className="nav__list"
              ref={listRef}
              onPointerOver={move}
              onFocus={move}
              onPointerLeave={hide}
              onBlur={hide}
            >
              {/* <li>
                <NavLink to="/" end className="nav__link">
                  Home
                </NavLink>
              </li> */}
              <li>
                <NavMenu
                  id="services-menu"
                  label="Services"
                  base="/services"
                  items={SERVICE_LINKS}
                  kicker="Services"
                  aside={{
                    kicker: "Not sure where to start?",
                    lede: "Tell us the problem. We will suggest the right mix.",
                    sub: "Most projects combine two or three of these, planned and built by one team.",
                  }}
                />
              </li>
              <li>
                <NavMenu
                  id="portfolio-menu"
                  label="Our Work"
                  base="/portfolio"
                  items={PORTFOLIO_LINKS}
                  kicker="Our Work"
                  aside={{
                    kicker: "Live work",
                    lede: "Every site is live to visit, every app is in use.",
                    cta: "Start a similar project",
                    note: "Stores, platforms and Android apps",
                  }}
                  compact
                />
              </li>
              {PAGE_LINKS.filter(([to]) => to !== "/contact").map(([to, label]) => (
                <li key={to}>
                  <NavLink to={to} className="nav__link">
                    {label}
                  </NavLink>
                </li>
              ))}
              <li className="nav__indicator" role="presentation" aria-hidden="true" />
            </ul>
          </nav>
          <div className="site-header__actions">
            {isPartners(location.pathname) ? (
              <a href="#apply" className="site-header__cta site-header__cta--apply" onClick={(e) => goToApply(e)}>
                <span>Apply now</span>
                <span className="site-header__cta-icon" aria-hidden="true">
                  <ArrowDown size={16} strokeWidth={2} />
                </span>
              </a>
            ) : (
              <Link to="/contact" className="site-header__cta">
                <span>Start a project</span>
                <span className="site-header__cta-icon" aria-hidden="true">
                  <ArrowUpRight size={16} strokeWidth={2} />
                </span>
              </Link>
            )}
            <button
              ref={toggleRef}
              className="site-header__toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
            >
              <span className="site-header__bars" aria-hidden="true">
                <i />
                <i />
              </span>
              <span className="site-header__menu-label">Menu</span>
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
