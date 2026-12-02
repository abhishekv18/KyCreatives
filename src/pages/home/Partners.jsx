import SplitHeading from "../../components/ui/SplitHeading";
import { partners } from "../../data/partners";

function Card({ p, hidden }) {
  return (
    <li className="pcard" aria-hidden={hidden || undefined}>
      <span className="pcard__logo">
        {p.wordmark ? (
          <span
            className={`pcard__wordmark ${p.wordmark.serif ? "pcard__wordmark--serif" : ""}`}
            style={{ color: p.wordmark.color }}
            aria-hidden="true"
          >
            {p.wordmark.text}
          </span>
        ) : (
          <img
            src={p.image}
            alt={hidden ? "" : p.name ? `${p.name} logo` : "Client logo"}
            loading="lazy"
            decoding="async"
            className={p.shape ? `pcard__img--${p.shape}` : undefined}
          />
        )}
      </span>
      <span className="pcard__name">{p.short || p.name || "Client"}</span>
      {p.url && (
        <a
          className="logo-link"
          href={p.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${p.name} website (opens in a new tab)`}
          tabIndex={hidden ? -1 : undefined}
        />
      )}
    </li>
  );
}

/*
  Client logos as a slow two-row slider. Every mark sits on an identical
  white card, so very different logos read as one
  set. Rows drift in opposite directions without stopping; with reduced
  motion they become a still, wrapping grid.
*/
export default function Partners() {
  const half = Math.ceil(partners.length / 2);
  const rows = [partners.slice(0, half), partners.slice(half)];

  return (
    <section className="partners" data-tone="light" aria-labelledby="partners-title">
      <div className="container partners__head">
        <p className="kicker kicker--dusk t-meta">Our clients</p>
        <div id="partners-title">
          <SplitHeading as="h2" className="partners__title" lines={["Businesses we’ve helped", "build and grow."]} />
        </div>
        <div className="partners__side" data-reveal="up">
          <p className="t-muted">
            We work with growing businesses and e-commerce brands to create digital experiences that support their next stage.
          </p>
        </div>
      </div>

      <div className="marquee">
        {rows.map((row, r) => (
          <div key={r} className={`marquee__row ${r ? "marquee__row--rev" : ""}`}>
            <ul role="list" className="marquee__track" aria-label={r ? undefined : "Client logos"}>
              {row.map((p) => (
                <Card key={p.name} p={p} />
              ))}
              {/* Duplicate set for a seamless loop; hidden from assistive tech */}
              {row.map((p) => (
                <Card key={`${p.name}-dup`} p={p} hidden />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
