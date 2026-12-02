/*
  Purpose-built interface compositions for services that have no published
  client screens to show. Each is labelled "Concept" wherever it appears.
  They use the brand tokens only and avoid invented business metrics.
*/
import { Search, ShoppingBag, Heart, Star, Bell, ChevronRight, Check, Lock, Users, FileText, Truck, Calendar } from "lucide-react";

const ico = { size: 14, strokeWidth: 1.5, "aria-hidden": true };

export function ConceptLabel({ children = "Concept", tone = "light" }) {
  return <span className={`concept-label concept-label--${tone} t-meta`}>{children}</span>;
}

/* The ceramic vase from the concept store, drawn as a product photograph */
function Vase({ tone = "sand", branch = true, crop = false }) {
  const t = {
    sand: ["#e8d6c0", "#c9ab8b", "#9c7c5e"],
    clay: ["#e2a27e", "#c0714d", "#8d4a30"],
    charcoal: ["#6b6670", "#45404c", "#26222b"],
  }[tone];
  const id = `vase-${tone}`;
  return (
    <svg
      viewBox={crop ? "58 118 84 84" : "0 0 200 240"}
      preserveAspectRatio="xMidYMid slice"
      className="pdp__vase"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}-b`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={t[1]} />
          <stop offset="0.38" stopColor={t[0]} />
          <stop offset="0.72" stopColor={t[1]} />
          <stop offset="1" stopColor={t[2]} />
        </linearGradient>
        <radialGradient id={`${id}-s`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#3b2a1f" stopOpacity="0.28" />
          <stop offset="1" stopColor="#3b2a1f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="222" rx="62" ry="9" fill={`url(#${id}-s)`} />
      {branch && (
        <g fill="none" stroke="#7a6a52" strokeLinecap="round" strokeWidth="1.6">
          <path d="M98 92 C96 64 92 40 84 14" />
          <path d="M91 52 C82 46 74 44 66 46" />
          <path d="M95 70 C104 60 114 56 126 56" />
          <path d="M88 30 C94 24 100 22 108 22" />
          <g fill="#b89a74" stroke="none">
            <ellipse cx="84" cy="14" rx="3.2" ry="5" transform="rotate(-20 84 14)" />
            <ellipse cx="66" cy="46" rx="3" ry="4.6" transform="rotate(-70 66 46)" />
            <ellipse cx="126" cy="56" rx="3" ry="4.6" transform="rotate(70 126 56)" />
            <ellipse cx="108" cy="22" rx="3" ry="4.6" transform="rotate(60 108 22)" />
          </g>
        </g>
      )}
      <path
        d="M86 86 C86 98 82 104 74 112 C56 128 52 150 54 172 C56 198 72 220 100 220 C128 220 144 198 146 172 C148 150 144 128 126 112 C118 104 114 98 114 86 Z"
        fill={`url(#${id}-b)`}
      />
      <ellipse cx="100" cy="86" rx="14" ry="3.2" fill={t[2]} opacity="0.55" />
      <path d="M70 140 C68 160 72 184 84 202" stroke="#fff" strokeOpacity="0.28" strokeWidth="5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/* A linen cushion in clay, for the cart thumbnail */
function Cushion() {
  return (
    <svg viewBox="0 0 100 100" className="pdp__cushion" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="cushion-b" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#d58a65" />
          <stop offset="1" stopColor="#a75a3d" />
        </linearGradient>
      </defs>
      <ellipse cx="50" cy="86" rx="34" ry="5" fill="#3b2a1f" opacity="0.18" />
      <path d="M18 24 Q50 16 82 24 Q90 50 82 78 Q50 86 18 78 Q10 50 18 24 Z" fill="url(#cushion-b)" />
      <path d="M22 30 Q50 23 78 30 Q85 50 78 72 Q50 79 22 72 Q15 50 22 30 Z" fill="none" stroke="#fff" strokeOpacity="0.22" strokeWidth="1.4" strokeDasharray="3 3" />
      <path d="M30 34 Q42 30 54 33" stroke="#fff" strokeOpacity="0.25" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/*
  A product page from the concept store ("maison", the same store as the
  phones in the e-commerce hero). `pins` numbers the five parts of the page
  in the order a shopper meets them.
*/
export function StorefrontMock({ pins = false }) {
  const Pin = ({ n }) => (pins ? <span className={`pdp__pin pdp__pin--${n}`}>{n}</span> : null);
  return (
    <div className="mock pdp" aria-hidden="true">
      <div className="pdp__nav">
        <span className="pdp__brand">maison</span>
        <span className="pdp__links">
          <i>New in</i>
          <i className="is-on">Ceramics</i>
          <i>Living</i>
          <i>Journal</i>
        </span>
        <span className="pdp__icons">
          <Search {...ico} />
          <Heart {...ico} />
          <span className="pdp__bag">
            <ShoppingBag {...ico} />
            <b>2</b>
          </span>
        </span>
      </div>

      <div className="pdp__body">
        <div className="pdp__gallery">
          <div className="pdp__shot">
            <Pin n={1} />
            <span className="pdp__tag">New season</span>
            <Vase tone="sand" />
            <span className="pdp__count">1 / 4</span>
          </div>
          <div className="pdp__thumbs">
            <i className="is-on">
              <Vase tone="sand" branch={false} />
            </i>
            <i>
              <Vase tone="clay" branch={false} />
            </i>
            <i>
              <Vase tone="charcoal" branch={false} />
            </i>
            <i className="pdp__thumb-detail">
              <Vase tone="sand" branch={false} crop />
            </i>
          </div>
        </div>

        <div className="pdp__info">
          <span className="pdp__crumb">Home / Ceramics / Vases</span>
          <div className="pdp__block">
            <Pin n={2} />
            <span className="pdp__title">Ceramic table vase</span>
            <span className="pdp__price">
              <b>₹1,890</b>
              <em>Inclusive of all taxes</em>
            </span>
            <span className="pdp__rating">
              <span className="pdp__stars">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} {...ico} />
                ))}
              </span>
              <u>4.8 · 126 reviews</u>
            </span>
          </div>

          <div className="pdp__block pdp__opts">
            <Pin n={3} />
            <span className="pdp__label">
              Colour <b>Sand</b>
            </span>
            <span className="pdp__swatches">
              <i className="is-on pdp__sw--sand" />
              <i className="pdp__sw--clay" />
              <i className="pdp__sw--charcoal" />
            </span>
            <span className="pdp__label">Size</span>
            <span className="pdp__sizes">
              <i>Small</i>
              <i className="is-on">Medium</i>
              <i className="is-out">Large</i>
            </span>
          </div>

          <div className="pdp__block pdp__buy">
            <Pin n={4} />
            <span className="pdp__cta">Add to bag</span>
            <span className="pdp__wish">
              <Heart {...ico} />
            </span>
          </div>

          <div className="pdp__block pdp__ship">
            <Pin n={5} />
            <span>
              <Truck {...ico} /> Delivered by <b>Thu, 12 Dec</b>
            </span>
            <span>
              <Check {...ico} /> Free returns within 7 days
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* A phone showing a real screenshot of a live app or store */
export function ShotPhone({ src, alt = "", className = "" }) {
  return (
    <div className={`mock mock-phone mock-phone--shot ${className}`}>
      <div className="mock-phone__notch" aria-hidden="true" />
      <div className="mock-phone__screen">
        <img src={src} alt={alt} width="390" height="844" loading="lazy" decoding="async" />
      </div>
    </div>
  );
}

/* A phone with an app home screen */
export function PhoneMock({ variant = "home" }) {
  return (
    <div className={`mock mock-phone mock-phone--${variant}`} aria-hidden="true">
      <div className="mock-phone__notch" />
      <div className="mock-phone__screen">
        <div className="mock-phone__status t-meta">
          <span>9:41</span>
          <span>●●●</span>
        </div>
        {variant === "product" ? (
          <>
            <div className="mock-phone__shopbar">
              <span className="mock-phone__shopname">maison</span>
              <span className="mock-phone__shopicons">
                <Heart {...ico} />
                <ShoppingBag {...ico} />
              </span>
            </div>
            <div className="mock-phone__product">
              <span className="mock-phone__vase" />
              <span className="mock-phone__badge">New</span>
              <span className="mock-phone__dots">
                <i className="is-on" />
                <i />
                <i />
              </span>
            </div>
            <div className="mock-phone__pinfo">
              <span className="mock-phone__pname">Ceramic table vase</span>
              <span className="mock-phone__prow">
                <strong>₹1,890</strong>
                <span className="mock-phone__stars">
                  <Star {...ico} />
                  4.8
                </span>
              </span>
              <span className="mock-phone__swatches">
                <i className="is-on" />
                <i />
                <i />
              </span>
            </div>
            <span className="mock-phone__buy">Add to bag</span>
          </>
        ) : variant === "cart" ? (
          <>
            <div className="mock-phone__hello">
              <span>Your bag</span>
              <span className="mock-phone__count">2 items</span>
            </div>
            <div className="mock-phone__perk">
              <span>
                <Truck {...ico} /> You’ve unlocked free delivery
              </span>
              <i />
            </div>
            <div className="mock-phone__items">
              {[
                ["Ceramic vase", "Sand", "₹1,890", "a"],
                ["Linen cushion", "Clay", "₹990", "b"],
              ].map(([name, opt, price, k]) => (
                <span key={k} className="mock-phone__item">
                  <i className={`mock-phone__thumb mock-phone__thumb--${k}`}>{k === "a" ? <Vase tone="sand" branch={false} /> : <Cushion />}</i>
                  <span>
                    <b>{name}</b>
                    <em>{opt} · Qty 1</em>
                  </span>
                  <strong>{price}</strong>
                </span>
              ))}
            </div>
            <div className="mock-phone__promo">
              <span>Add a discount code</span>
              <b>Apply</b>
            </div>
            <div className="mock-phone__totals">
              <span>
                Delivery <em>Free</em>
              </span>
              <span className="mock-phone__total">
                <b>Total</b>
                <b>₹2,880</b>
              </span>
              <small>Inclusive of all taxes</small>
            </div>
            <span className="mock-phone__buy">
              <Lock {...ico} /> Checkout
            </span>
            <span className="mock-phone__note">
              <Truck {...ico} /> Arrives by Friday
            </span>
          </>
        ) : variant === "home" ? (
          <>
            <div className="mock-phone__hello">
              <span>Good morning</span>
              <Bell {...ico} />
            </div>
            <div className="mock-phone__card mock-phone__card--grad">
              <span>Your next appointment</span>
              <strong>Tuesday, 10:30</strong>
              <em>Reschedule</em>
            </div>
            <div className="mock-phone__row">
              <span className="mock-phone__tile">
                <Calendar {...ico} />
                Book
              </span>
              <span className="mock-phone__tile">
                <FileText {...ico} />
                Records
              </span>
              <span className="mock-phone__tile">
                <Users {...ico} />
                Family
              </span>
            </div>
            <div className="mock-phone__list">
              <span>
                <i />
                Reminder set for tomorrow
                <ChevronRight {...ico} />
              </span>
              <span>
                <i />
                New message from support
                <ChevronRight {...ico} />
              </span>
              <span>
                <i />
                Receipt ready to download
                <ChevronRight {...ico} />
              </span>
            </div>
          </>
        ) : (
          <>
            <div className="mock-phone__hello">
              <span>Order status</span>
            </div>
            <div className="mock-phone__eta">
              <span className="mock-phone__eta-icon">
                <Truck {...ico} />
              </span>
              <span className="mock-phone__eta-text">
                <b>Arriving today</b>
                <em>By 7:00 pm · Order #1048</em>
              </span>
              <span className="mock-phone__eta-bar">
                <i />
              </span>
            </div>
            <div className="mock-phone__steps">
              {["Order placed", "Packed", "Out for delivery", "Delivered"].map((s, i) => (
                <span key={s} className={i < 3 ? "is-done" : ""}>
                  <i>{i < 3 ? <Check {...ico} /> : null}</i>
                  {s}
                </span>
              ))}
            </div>
            <div className="mock-phone__card">
              <span>Need help with this order?</span>
              <em>Chat with us</em>
            </div>
          </>
        )}
        {variant !== "product" && variant !== "cart" && (
          <div className="mock-phone__tabbar">
            <i className="is-on" />
            <i />
            <i />
            <i />
          </div>
        )}
      </div>
    </div>
  );
}

/* A role-based portal screen */
export function PortalMock() {
  const rows = [
    ["Purchase order", "Awaiting approval", "warn"],
    ["Invoice", "Paid", "ok"],
    ["Delivery note", "Uploaded", "ok"],
    ["Price list", "Updated", "info"],
  ];
  return (
    <div className="mock mock-portal" aria-hidden="true">
      <aside className="mock-portal__side">
        <span className="mock-portal__org">Vendor portal</span>
        {["Overview", "Orders", "Invoices", "Documents", "Team"].map((s, i) => (
          <span key={s} className={i === 1 ? "is-on" : ""}>
            {s}
          </span>
        ))}
        <span className="mock-portal__role">
          <Lock {...ico} /> Role: Supplier
        </span>
      </aside>
      <div className="mock-portal__main">
        <div className="mock-portal__head">
          <span>Orders</span>
          <span className="mock-portal__search">
            <Search {...ico} /> Search orders
          </span>
        </div>
        <div className="mock-portal__table">
          <div className="mock-portal__tr mock-portal__th">
            <span>Document</span>
            <span>Status</span>
            <span>Owner</span>
          </div>
          {rows.map(([doc, status, tone]) => (
            <div className="mock-portal__tr" key={doc}>
              <span>{doc}</span>
              <span className={`mock-status mock-status--${tone}`}>{status}</span>
              <span className="mock-portal__avatar" />
            </div>
          ))}
        </div>
        <div className="mock-portal__note">
          <Users {...ico} /> Only the purchasing team can approve orders.
        </div>
      </div>
    </div>
  );
}

/* A web app workspace: structured content, labelled, no vanity numbers */
export function DashboardMock() {
  return (
    <div className="mock mock-dash" aria-hidden="true">
      <div className="mock-dash__top">
        <span className="mock-dash__logo" />
        <span className="mock-dash__tabs">
          <i className="is-on">Bookings</i>
          <i>Customers</i>
          <i>Settings</i>
        </span>
        <span className="mock-dash__user" />
      </div>
      <div className="mock-dash__body">
        <div className="mock-dash__col">
          <span className="mock-dash__h">This week</span>
          <div className="mock-dash__cal">
            {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => (
              <div key={d}>
                <span>{d}</span>
                <i style={{ height: `${[40, 64, 52, 78, 30][i]}%` }} />
              </div>
            ))}
          </div>
        </div>
        <div className="mock-dash__col">
          <span className="mock-dash__h">Today</span>
          {["Site visit, Sector 37", "Design review", "Handover call"].map((t, i) => (
            <span className="mock-dash__item" key={t}>
              <i className={`dot dot--${["violet", "cobalt", "cyan"][i]}`} />
              {t}
            </span>
          ))}
          <span className="mock-dash__btn">New booking</span>
        </div>
      </div>
    </div>
  );
}

/*
  A campaign creative set in KY Creatives' own identity, shown as the formats
  it would actually run in: a 9:16 story, a 1:1 feed post and an organic
  search listing. Headlines are the examples from the brand guidelines; the
  search snippet is KY Creatives' own description. No metrics are shown.
  Sized with container query units, so it scales as one piece.
*/
export function CampaignSet() {
  return (
    <div className="cset" aria-hidden="true">
      <div className="cset__post">
        <div className="cset__top">
          <img className="cset__mark" src="/brand/ky-flame-icon.png" alt="" width="512" height="512" loading="lazy" />
          <span className="cset__kind">Instagram post</span>
        </div>
        <div className="cset__copy">
          <p className="cset__head">Software that sells.</p>
          <p className="cset__sub">Websites, apps and stores, designed and built by one team.</p>
        </div>
        <div className="cset__foot">
          <p className="cset__url">kycreatives.com</p>
          <span className="cset__dots">
            <i className="is-on" />
            <i />
            <i />
          </span>
        </div>
      </div>

      <div className="cset__story">
        <div className="cset__bars">
          <i className="is-done" />
          <i />
        </div>
        <div className="cset__who">
          <img src="/brand/ky-flame-icon.png" alt="" width="512" height="512" loading="lazy" />
          <span>kycreatives</span>
        </div>
        <p className="cset__head">Apps that turn browsers into buyers.</p>
        <span className="cset__cta">Start a project</span>
      </div>

      <div className="cset__serp">
        <div className="cset__site">
          <img src="/brand/ky-flame-icon.png" alt="" width="512" height="512" loading="lazy" />
          <span>
            <b>KY Creatives</b>
            <em>https://www.kycreatives.com</em>
          </span>
        </div>
        <p className="cset__title">E-commerce, Mobile Apps &amp; Custom Software | KY Creatives</p>
        <p className="cset__desc">
          KY Creatives designs and develops e-commerce platforms, mobile applications and custom software for businesses
          worldwide.
        </p>
      </div>
    </div>
  );
}

/*
  KY Creatives' identity applied, as an agency would present it: the website
  on screen, the brand guidelines cover, the palette, and the flame mark as an
  app icon. Real assets and real details only.
*/
export function IdentitySet() {
  return (
    <div className="iset" aria-hidden="true">
      <div className="iset__web">
        <div className="iset__bar">
          <span className="iset__dots">
            <i />
            <i />
            <i />
          </span>
          <span className="iset__url">KY Creatives / Brand system</span>
        </div>
        <div className="iset__canvas">
          <span className="iset__tools">
            <i />
            <i className="is-on" />
            <i />
            <i />
          </span>
          <div className="iset__board">
            <div className="iset__art">
              <span className="iset__art-label">Logo / construction</span>
              <div className="iset__frame">
                <i className="iset__ring iset__ring--a" />
                <i className="iset__ring iset__ring--b" />
                <img src="/brand/ky-flame-icon.png" alt="" width="512" height="512" loading="lazy" />
                <span className="iset__select">
                  <b />
                  <b />
                  <b />
                  <b />
                </span>
              </div>
            </div>
            <div className="iset__type">
              <span className="iset__art-label">Type</span>
              <span className="iset__aa">Aa</span>
              <span className="iset__font">
                <b>Libre Baskerville</b>
                <em>Display</em>
              </span>
              <span className="iset__font">
                <b className="is-sans">DM Sans</b>
                <em>Text</em>
              </span>
            </div>
          </div>
          <div className="iset__layers">
            <span className="iset__art-label">Layers</span>
            {["Logo", "Colour", "Type", "Voice"].map((l, i) => (
              <span key={l} className={`iset__layer ${i === 0 ? "is-on" : ""}`}>
                <i />
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="iset__comp">
        <span className="iset__art-label">Components</span>
        <span className="iset__comp-row">
          <b className="iset__btn">Start a project</b>
          <b className="iset__btn iset__btn--ghost">Our work</b>
        </span>
        <span className="iset__input">
          <em>Email</em>
          <span>
            name@company.com
            <i />
          </span>
        </span>
        <span className="iset__comp-row">
          <span className="iset__toggle">
            <i />
          </span>
          <span className="iset__chip">E-commerce</span>
          <span className="iset__chip iset__chip--on">Brand</span>
        </span>
      </div>

      <div className="iset__book">
        <img className="iset__book-mark" src="/brand/ky-flame-icon.png" alt="" width="512" height="512" loading="lazy" />
        <p className="iset__book-title">Brand guidelines</p>
        <p className="iset__book-sub">Logo, colour, type and voice</p>
        <span className="iset__book-band" />
      </div>

      <div className="iset__palette">
        <span className="iset__palette-label">Palette</span>
        <span className="iset__swatches">
          {["#E2418F", "#FF9533", "#7B4DD9", "#4C8DEB", "#6FE3F5", "#17121F"].map((c) => (
            <i key={c} style={{ background: c }} />
          ))}
        </span>
      </div>

      <div className="iset__icon">
        <img src="/brand/ky-flame-icon.png" alt="" width="512" height="512" loading="lazy" />
      </div>
    </div>
  );
}
