import { CalendarDays, Check, LayoutGrid, Plus, Settings, Users } from "lucide-react";

/*
  The Website development hero: what the service makes, drawn rather than
  screenshotted. One concept client, an interior design firm ("Linden
  Interiors"): its website in a browser window, the booking app behind it, and
  the code and deploy log that join the two. Built from the brand palette and
  scaled as one with container units. It is a concept, labelled as one, so it
  shows no client work and no real figures.
*/
const TODAY = [
  ["MR", "Site visit", "Mehta residence", "10:30", "wbs-dot--violet"],
  ["AO", "Design review", "Arora office", "14:00", "wbs-dot--cobalt"],
  ["KA", "Handover", "Kapoor apartment", "17:00", "wbs-dot--flame"],
];

const CARDS = [
  ["Residential", "Homes and apartments", "a"],
  ["Workspaces", "Offices and showrooms", "b"],
  ["Styling", "Furniture and finishes", "c"],
];

const LOG = ["Design approved", "Build passed", "Tests passed", "Speed check 98", "Live"];

/* the firm's hero image: a calm living room under an arched window */
function Room() {
  return (
    <svg viewBox="0 0 200 180" className="wbs-site__art" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="wbs-arch">
          <path d="M28 180 V88 a72 72 0 0 1 144 0 V180 Z" />
        </clipPath>
        <linearGradient id="wbs-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#efe6da" />
          <stop offset="1" stopColor="#e4d6c4" />
        </linearGradient>
        <linearGradient id="wbs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7efe4" />
          <stop offset="1" stopColor="#f0dcc4" />
        </linearGradient>
        <linearGradient id="wbs-sofa" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c27654" />
          <stop offset="1" stopColor="#a65c3f" />
        </linearGradient>
      </defs>
      <g clipPath="url(#wbs-arch)">
        <rect width="200" height="180" fill="url(#wbs-wall)" />
        {/* window */}
        <path d="M70 120 V70 a30 30 0 0 1 60 0 V120 Z" fill="url(#wbs-sky)" />
        <path d="M70 120 V70 a30 30 0 0 1 60 0 V120 M100 40 V120 M70 88 H130" fill="none" stroke="#cdb79c" strokeWidth="2" />
        {/* light on the floor */}
        <path d="M70 146 L130 146 L150 180 L50 180 Z" fill="#fff" opacity="0.28" />
        {/* floor */}
        <rect y="146" width="200" height="34" fill="#d8c3a8" />
        {/* pendant */}
        <path d="M100 0 V22" stroke="#6b5a48" strokeWidth="1" />
        <path d="M90 30 a10 9 0 0 1 20 0 Z" fill="#2b2420" />
        {/* plant */}
        <path d="M156 146 l-4 -18 h18 l-4 18 Z" fill="#b9a284" />
        <g fill="#6f8461">
          <ellipse cx="160" cy="112" rx="5" ry="13" transform="rotate(-18 160 112)" />
          <ellipse cx="167" cy="108" rx="5" ry="14" transform="rotate(16 167 108)" />
          <ellipse cx="162" cy="100" rx="4" ry="12" />
        </g>
        {/* sofa */}
        <rect x="44" y="118" width="88" height="22" rx="7" fill="url(#wbs-sofa)" />
        <rect x="40" y="128" width="96" height="16" rx="6" fill="#b4664a" />
        <rect x="52" y="122" width="34" height="10" rx="4" fill="#cf8a69" />
        <rect x="90" y="122" width="34" height="10" rx="4" fill="#cf8a69" />
        <path d="M48 144 v5 M128 144 v5" stroke="#4a3a2e" strokeWidth="2" strokeLinecap="round" />
        {/* side table */}
        <ellipse cx="146" cy="138" rx="9" ry="2.5" fill="#2b2420" />
        <path d="M146 138 V149" stroke="#2b2420" strokeWidth="2" />
      </g>
      <path d="M28 180 V88 a72 72 0 0 1 144 0 V180" fill="none" stroke="#17121f" strokeOpacity="0.14" />
    </svg>
  );
}

function Site() {
  return (
    <div className="wbs-site">
      <div className="wbs-bar">
        <i />
        <i />
        <i />
        <span>lindeninteriors.com</span>
      </div>
      <div className="wbs-site__nav">
        <b>Linden Interiors</b>
        <span>Projects</span>
        <span>Services</span>
        <span>Journal</span>
        <em>Book a consultation</em>
      </div>
      <div className="wbs-site__hero">
        <div>
          <p className="wbs-site__eyebrow">Interior design</p>
          <p className="wbs-site__title">
            Rooms shaped around
            <br />
            <span>the way you live.</span>
          </p>
          <p className="wbs-site__lead">Homes and workspaces, from the first sketch to the final styling.</p>
          <p className="wbs-site__actions">
            <span className="wbs-site__cta">Book a consultation</span>
            <span className="wbs-site__link">View projects</span>
          </p>
        </div>
        <Room />
      </div>
      <ul className="wbs-site__cards">
        {CARDS.map(([title, text, k]) => (
          <li key={title}>
            <i className={`wbs-thumb wbs-thumb--${k}`} />
            <span>
              <b>{title}</b>
              <em>{text}</em>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  return (
    <div className="wbs-app">
      <div className="wbs-app__rail">
        <i className="wbs-app__logo">L</i>
        <LayoutGrid strokeWidth={1.75} />
        <CalendarDays strokeWidth={1.75} className="is-on" />
        <Users strokeWidth={1.75} />
        <Settings strokeWidth={1.75} className="is-end" />
      </div>
      <div className="wbs-app__main">
        <div className="wbs-app__head">
          <b>Bookings</b>
          <span>This week</span>
          <em>
            <Plus strokeWidth={2.25} />
          </em>
        </div>
        <div className="wbs-app__body">
          <div className="wbs-app__chart">
            <p className="wbs-app__label">Enquiries from the website</p>
            <svg viewBox="0 0 220 110" preserveAspectRatio="none">
              <defs>
                <linearGradient id="wbs-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7b4dd9" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#7b4dd9" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="wbs-dusk" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#7b4dd9" />
                  <stop offset="100%" stopColor="#4c8deb" />
                </linearGradient>
              </defs>
              <path d="M0 28 H220 M0 56 H220 M0 84 H220" stroke="#17121f" strokeOpacity="0.07" fill="none" vectorEffect="non-scaling-stroke" />
              <path d="M0 88 C30 84 40 58 72 62 S112 84 146 48 S196 22 220 16 V110 H0 Z" fill="url(#wbs-area)" />
              <path d="M0 88 C30 84 40 58 72 62 S112 84 146 48 S196 22 220 16" fill="none" stroke="url(#wbs-dusk)" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
            <p>
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
            </p>
          </div>
          <ul className="wbs-app__list">
            {TODAY.map(([tag, name, client, time, dot]) => (
              <li key={name}>
                <i className={`wbs-dot ${dot}`}>{tag}</i>
                <span className="wbs-app__who">
                  <b>{name}</b>
                  <em>{client}</em>
                </span>
                <span>{time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Code() {
  return (
    <>
      <pre className="wbs-code">
        <code>
          <span className="wbs-c">{"// website form → bookings app"}</span>
          {"\n"}
          <span className="wbs-k">export async function</span> <span className="wbs-f">book</span>
          {"("}
          <span className="wbs-a">form</span>
          {") {\n  "}
          <span className="wbs-k">const</span>
          {" slot = "}
          <span className="wbs-k">await</span>
          {" calendar."}
          <span className="wbs-f">next</span>
          {"("}
          <span className="wbs-s">{'"visit"'}</span>
          {");\n  "}
          <span className="wbs-k">await</span>
          {" bookings."}
          <span className="wbs-f">add</span>
          {"(form, slot);\n}"}
        </code>
      </pre>
      <div className="wbs-log">
        <p className="wbs-log__head">deploy · main</p>
        <ul>
          {LOG.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default function WebBuildScene() {
  return (
    <div
      className="wbs"
      role="img"
      aria-label="A concept website for an interior design firm in a browser window, the booking app behind it and a panel of the code that joins them."
    >
      <div className="wbs__code" data-reveal="up" data-delay="0.1" aria-hidden="true">
        <Code />
      </div>
      <div className="wbs__site" data-reveal="up" data-delay="0.2" aria-hidden="true">
        <Site />
      </div>
      <div className="wbs__app" data-reveal="up" data-delay="0.35" aria-hidden="true">
        <App />
      </div>
      <p className="wbs__toast" data-reveal="up" data-delay="0.5" aria-hidden="true">
        <i>
          <Check strokeWidth={2.75} />
        </i>
        New booking from the website
      </p>
    </div>
  );
}
