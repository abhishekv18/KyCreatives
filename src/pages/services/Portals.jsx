import { ShoppingCart, Truck, IdCard, ShieldCheck, Database } from "lucide-react";
import { serviceBySlug } from "../../data/services";
import { useServiceMeta } from "../../hooks/usePageMeta";
import {
  ServiceHero,
  ServiceEnquiry,
  Offerings,
  Deliverables,
  ServiceFaq,
  OtherServices,
  PortalCase,
} from "../../components/service/ServiceBlocks";
import SplitHeading from "../../components/ui/SplitHeading";
import ContactCTA from "../../components/ui/ContactCTA";
import PartnersStrip from "../../components/ui/PartnersStrip";
import { Blueprint } from "../../components/art/Art";
import { PortalMock } from "../../components/visuals/Visuals";
import JsonLd from "../../components/seo/JsonLd";
import { serviceSchema } from "../../lib/serviceSchema";

const service = serviceBySlug.portals;

// The MaaCubs web platform: screens captured from the live site.
const MAACUBS_PORTAL = {
  name: "MaaCubs",
  kind: "Admin portal",
  sector: "Mother and baby healthcare",
  to: "/portfolio",
  link: { href: "https://www.maacubs.com/", label: "maacubs.com" },
  windowTitle: "MaaCubs Admin",
  summary:
    "The admin portal behind the MaaCubs app. The client’s team manages doctors, consultations and payouts, live doctor sessions, patients and every piece of content the app shows, from one place.",
  built: [
    "Dashboard for users, doctors and approvals",
    "Consultation ledger, escrow and weekly doctor payouts",
    "Live doctor meetings with bookings and attendance",
    "Content management for diet plans, FAQs and articles",
    "Free and premium access set per piece of content",
  ],
  // Real screens from the live portal.
  screens: [
    {
      label: "Dashboard",
      src: "/images/work/maacubs-admin-dashboard-sm.webp",
      alt: "MaaCubs admin dashboard: total users, doctors, patients and pending approvals, with platform growth and weekly registration charts",
    },
    {
      label: "Health library",
      src: "/images/work/maacubs-admin-health-library-sm.webp",
      alt: "MaaCubs admin health library: 123 published articles across eight health pillars, with category filters and article actions",
    },
    {
      label: "Diet plans",
      src: "/images/work/maacubs-admin-diet-plans-sm.webp",
      alt: "MaaCubs admin diet plans: plans for pregnancy, baby care and planning, each with its week or month range and meals",
    },
    {
      label: "FAQs and paywall",
      src: "/images/work/maacubs-admin-faq-sm.webp",
      alt: "MaaCubs admin FAQ control centre: 221 doctor-verified FAQs, with free and premium access set for each",
    },
  ],
};

const SCHEMA = serviceSchema(service, {
  serviceType: "Custom software development",
  description:
    "Custom business software, web applications and digital platforms: business applications, CRM and ERP systems, SaaS products, customer, vendor and employee portals, internal management systems, workflow automation, integrations and cloud deployment.",
});

// Each role, what it does, and the screens it can reach. Illustrative of a
// typical portal; the real map is drawn with each client in discovery.
const ROLES = [
  {
    icon: ShoppingCart,
    role: "Customers",
    does: "Place and track orders, download invoices, raise requests.",
    sees: ["Orders", "Invoices", "Support"],
    side: "left",
  },
  {
    icon: Truck,
    role: "Vendors",
    does: "Receive purchase orders, update stock and prices, upload documents.",
    sees: ["Purchase orders", "Price lists", "Documents"],
    side: "left",
  },
  {
    icon: IdCard,
    role: "Employees",
    does: "Apply for leave, find policies, complete training, see updates.",
    sees: ["Leave", "Policies", "Training"],
    side: "right",
  },
  {
    icon: ShieldCheck,
    role: "Admins",
    does: "Manage users and permissions, approve work, export reports.",
    sees: ["Everything, with an audit trail"],
    side: "right",
  },
];

// Portal types listed in the KYCreatives service menu on kycreatives.com.
const TYPES = ["Sales CRM", "B2B portals", "B2C portals", "Online exam systems", "Travel booking portals", "Custom PHP portals"];

function HeroVisual() {
  return (
    <div className="hero-fit hero-fit--portal">
      <div
        className="portal-hero"
        role="img"
        aria-label="A supplier portal, showing the supplier role and a purchase order waiting for approval"
      >
        <div className="portal-hero__mock" data-reveal="up">
          <PortalMock />
        </div>
      </div>
    </div>
  );
}

function Role({ r }) {
  const Icon = r.icon;
  return (
    <li className={`rmap__role rmap__role--${r.side}`} data-reveal="up">
      <span className="rmap__icon">
        <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
      </span>
      <h3 className="rmap__name">{r.role}</h3>
      <p className="rmap__does">{r.does}</p>
      <p className="rmap__sees t-meta">
        <span>Sees:</span> {r.sees.join(" / ")}
      </p>
    </li>
  );
}

function RoleMap() {
  const left = ROLES.filter((r) => r.side === "left");
  const right = ROLES.filter((r) => r.side === "right");
  return (
    <section className="roles section on-dark" data-tone="dark" aria-labelledby="roles-title">
      <Blueprint className="roles__grid-art" />
      <div className="container">
        <div className="cmp__head">
          <p className="kicker kicker--aqua t-meta">How a portal works</p>
          <div id="roles-title">
            <SplitHeading className="offer__title" lines={["Different people,", "one source of truth."]} />
          </div>
          <p className="roles__lead" data-reveal="up">
            Each role sees its own screens and actions. Underneath, everyone works on the same records, so nothing has
            to be copied between emails and spreadsheets.
          </p>
        </div>

        <div className="rmap">
          <svg className="rmap__lines" viewBox="0 0 1200 560" preserveAspectRatio="none" aria-hidden="true" data-draw-scrub="">
            <defs>
              <linearGradient id="rmap-g" x1="0" x2="1">
                <stop offset="0" stopColor="#6FE3F5" />
                <stop offset="1" stopColor="#4C8DEB" />
              </linearGradient>
            </defs>
            {[
              "M 360 130 C 470 130, 470 280, 560 280",
              "M 360 430 C 470 430, 470 280, 560 280",
              "M 840 130 C 730 130, 730 280, 640 280",
              "M 840 430 C 730 430, 730 280, 640 280",
            ].map((d) => (
              <path key={d} d={d} fill="none" stroke="url(#rmap-g)" strokeWidth="2" pathLength="1" data-draw="" vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
          <ul role="list" className="rmap__col">
            {left.map((r) => (
              <Role key={r.role} r={r} />
            ))}
          </ul>
          <div className="rmap__core" data-reveal="up">
            <Database size={30} strokeWidth={1.5} aria-hidden="true" />
            <p className="rmap__core-title">Your business data</p>
            <p>Orders, documents, people and history, with a record of every change.</p>
          </div>
          <ul role="list" className="rmap__col">
            {right.map((r) => (
              <Role key={r.role} r={r} />
            ))}
          </ul>
        </div>
        <p className="roles__note t-meta">An illustrative role map. Yours is drawn with you during discovery.</p>
      </div>
    </section>
  );
}

export default function Portals() {
  useServiceMeta(service);
  return (
    <div className="svcpage svcpage--cobalt">
      <JsonLd data={SCHEMA} />
      <ServiceHero
        service={service}
        theme="cobalt"
        art={<Blueprint tone="light" />}
        aside={<HeroVisual />}
        breadcrumb
        start="#consultation"
      />
      <ServiceEnquiry service={service} />
      <RoleMap />
      <Offerings
        service={service}
        title={["Software for every part", "of your business."]}
        lead="Start with the process that costs your team the most time each week. Most systems grow from one well-solved job."
      />
      <section className="ptypes" data-tone="light" aria-labelledby="ptypes-title">
        <div className="container ptypes__inner">
          <h2 id="ptypes-title" className="ptypes__title" data-reveal="up">
            Systems we have delivered.
          </h2>
          <ul role="list" className="ptypes__list" data-stagger="">
            {TYPES.map((t, i) => (
              <li key={t}>
                <span className="t-meta">{String(i + 1).padStart(2, "0")}</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <PortalCase
        item={MAACUBS_PORTAL}
        title={["Software we have", "designed and built."]}
        lead="The admin portal that runs a doctor-led healthcare app: doctors, payouts, live sessions and all in-app content, managed in one place."
      />
      <Deliverables items={service.deliverables} tone="violet" title={["From process map", "to trained team."]} />
      <ServiceFaq faqs={service.faqs} />
      <OtherServices current={service.slug} />
      <PartnersStrip />
      <ContactCTA lines={["Which spreadsheet", "goes first?"]} />
    </div>
  );
}
