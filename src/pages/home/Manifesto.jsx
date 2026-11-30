import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion } from "../../lib/motion";

/*
  Who we are: the section heading set as the large statement, its words
  filling from a light tint to Ink as the reader scrolls, then a short
  description of the company. The text is always real, readable text; only
  its colour changes.
*/
const STATEMENT = ["One", "team", "for", "design,", "development", "and", "digital", "growth."];
const ACCENT = new Set(["design,", "development"]);
const FLAME = new Set(["growth."]);

export default function Manifesto() {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const words = gsap.utils.toArray(".manifesto__w", ref.current);
      gsap.fromTo(
        words,
        { opacity: 0.18 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: ".manifesto__text", start: "top 78%", end: "bottom 55%", scrub: 0.4 },
        }
      );
    },
    { scope: ref }
  );

  let n = 0;
  return (
    <section className="manifesto" ref={ref} data-tone="light" aria-labelledby="manifesto-title">
      <div className="container manifesto__inner">
        <p className="manifesto__label t-meta">
          <span className="manifesto__rule" aria-hidden="true" />
          Who we are
        </p>
        <div className="manifesto__body">
        <h2 id="manifesto-title" className="manifesto__text">
          {STATEMENT.map((w) => {
            const key = n++;
            const cls = FLAME.has(w) ? " manifesto__w--flame" : ACCENT.has(w) ? " manifesto__w--accent" : "";
            return (
              <span key={key} className={`manifesto__w${cls}`}>
                {w}{" "}
              </span>
            );
          })}
        </h2>
        <p className="manifesto__copy">
          KY Creatives is a website and software development company helping businesses turn ideas into reliable digital
          products. From e-commerce websites and mobile apps to custom web applications, we bring strategy, design and
          engineering together from the first conversation to launch.
        </p>
        </div>
      </div>
    </section>
  );
}
