import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SplitHeading from "../../components/ui/SplitHeading";
import ServiceVisual from "../../components/visuals/ServiceVisual";
import { serviceIcons, serviceStage } from "../../components/ui/serviceIcons";
import { gsap, prefersReducedMotion } from "../../lib/motion";

/*
  Three service pillars. General website development is folded into the
  first pillar with e-commerce; each pillar links to its own service page.
  `slug` picks the visual, icon and colour stage already drawn for it.
*/
const PILLARS = [
  {
    slug: "d2c",
    name: "Website & E-commerce Development",
    path: "/services/website-development",
    desc: "Business websites and e-commerce stores designed to present your brand, improve the customer journey and support online sales, on Shopify, WooCommerce or a custom build.",
  },
  {
    slug: "mobile-apps",
    name: "Mobile App Development",
    path: "/services/mobile-app-development",
    desc: "Mobile applications planned, designed and developed around your product, users and business requirements, including testing and release support.",
  },
  {
    slug: "portals",
    name: "Custom Software & Web Application Development",
    path: "/services/custom-software-development",
    desc: "Custom web applications, customer portals, internal tools, SaaS products, CRM-style systems and workflow automation built around the way your business operates.",
  },
];

export default function ServicesIndex() {
  const services = PILLARS;
  const [active, setActive] = useState(services[0].slug);
  const ref = useRef(null);

  // Phones and tablets: each service's visual rises into place as it arrives,
  // then its contents drift gently against the scroll.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add("(max-width: 959px)", () => {
        gsap.utils.toArray(".svcx__inline", ref.current).forEach((stage) => {
          gsap.fromTo(
            stage,
            { y: 48, scale: 0.94, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out",
              // plays each time the stage arrives, from either direction
              scrollTrigger: { trigger: stage, start: "top 88%", end: "bottom 12%", toggleActions: "play reverse play reverse" },
            }
          );
          const inner = stage.querySelector(".sv");
          if (inner) {
            gsap.fromTo(
              inner,
              { yPercent: 6 },
              {
                yPercent: -6,
                ease: "none",
                scrollTrigger: { trigger: stage, start: "top bottom", end: "bottom top", scrub: 0.8 },
              }
            );
          }
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section id="services" className="svcx" ref={ref} data-tone="light" aria-labelledby="svcx-title">
      <div className="container">
        <div className="svcx__head">
          <p className="kicker kicker--dusk t-meta">Services</p>
          <div id="svcx-title">
            <SplitHeading as="h2" className="svcx__title" lines={["Three ways", "we can help."]} />
          </div>
          <p className="t-lead" data-reveal="up">
            Websites and online stores, mobile apps and custom software, designed and engineered by one team. Start with the
            one you need now; the rest are there when you are ready.
          </p>
        </div>

        <div className="svcx__grid">
          <ol role="list" className="svcx__list">
            {services.map((s, i) => {
              const Icon = serviceIcons[s.slug];
              const on = active === s.slug;
              return (
                <li key={s.slug} className={`svcx__item ${on ? "is-active" : ""}`} data-stage={serviceStage[s.slug]}>
                  <Link
                    to={s.path}
                    className="svcx__link"
                    onPointerEnter={() => setActive(s.slug)}
                    onFocus={() => setActive(s.slug)}
                  >
                    <span className="svcx__num t-meta" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="svcx__name">
                      <span>
                        {s.name.split(/(E-commerce)/).map((part, k) =>
                          part === "E-commerce" ? (
                            <span key={k} className="nobr">
                              {part}
                            </span>
                          ) : (
                            part
                          )
                        )}
                      </span>
                    </h3>
                    <span className="svcx__desc">{s.desc}</span>
                    <span className="svcx__go" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.5} />
                      <ArrowUpRight size={20} strokeWidth={1.5} />
                    </span>
                  </Link>
                  {/* On touch screens every service shows its own visual inline. */}
                  <div className={`svcx__inline stage stage--${serviceStage[s.slug]}`} aria-hidden="true">
                    <ServiceVisual slug={s.slug} compact />
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="svcx__stage-wrap" aria-hidden="true">
            <div className="svcx__stage">
              {services.map((s) => (
                <div key={s.slug} className={`svcx__panel stage stage--${serviceStage[s.slug]} ${active === s.slug ? "is-on" : ""}`}>
                  <ServiceVisual slug={s.slug} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
