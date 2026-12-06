import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Mail, Phone, MessageCircle, MapPin, Info, CheckCircle2, AlertCircle, Check, ArrowUpRight, HelpCircle, Send } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import PageHero from "../components/ui/PageHero";
import PartnersStrip from "../components/ui/PartnersStrip";
import Button from "../components/ui/Button";
import { Arcs, Glow } from "../components/art/Art";
import { Link } from "react-router-dom";
import JsonLd from "../components/seo/JsonLd";
import { ORIGIN } from "../lib/serviceSchema";
import { WhatsAppMark } from "../components/ui/WhatsAppButton";
import { serviceIcons } from "../components/ui/serviceIcons";
import SocialIcon from "../components/ui/SocialIcon";
import { company, social, reviewLinks } from "../data/site";
import Toast, { formErrorToast } from "../components/ui/Toast";

import { ENQUIRY_EMAIL, sendEnquiry } from "../lib/enquiry";

// Project types, in the order the homepage presents the services
const OTHER = "Other";
const PROJECT_TYPES = [
  ["Website", "web-apps-websites"],
  ["E-commerce store", "d2c"],
  ["Mobile app", "mobile-apps"],
  ["Custom software / web application", "portals"],
];
const SERVICE_OPTIONS = [...PROJECT_TYPES.map(([label]) => label), OTHER];
const SERVICE_ICON = Object.fromEntries(PROJECT_TYPES.map(([label, slug]) => [label, serviceIcons[slug]]));

const clock = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });

/* The quickest ways to reach the team, with the local time in Mathura. */
function ReachCard() {
  const [now, setNow] = useState(() => clock.format(new Date()));
  useEffect(() => {
    const t = setInterval(() => setNow(clock.format(new Date())), 20000);
    return () => clearInterval(t);
  }, []);
  const ways = [
    { key: "mail", icon: <Mail size={18} strokeWidth={1.7} />, label: "Email", value: company.email, note: "Briefs, documents and quotes", href: `mailto:${company.email}` },
    { key: "wa", icon: <WhatsAppMark />, label: "WhatsApp", value: company.phoneDisplay, note: "Quick questions and voice notes", href: company.whatsapp, external: true },
    { key: "call", icon: <Phone size={18} strokeWidth={1.7} />, label: "Call", value: company.phoneDisplay, note: "Talk it through with the team", href: company.phoneHref },
  ];
  return (
    <div className="reach reach--v2" data-reveal="up" data-delay="0.25">
      <div className="reach__head">
        <h2 className="reach__title">Quickest ways to reach us</h2>
        <p className="reach__sub">Write, message or call. Your message goes straight to the people who build your project.</p>
      </div>
      <ul role="list" className="reach__list">
        {ways.map(({ key, icon, label, value, note, href, external }) => (
          <li key={key}>
            <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              <span className={`reach__icon reach__icon--${key}`} aria-hidden="true">
                {icon}
              </span>
              <span className="reach__text">
                <span className="reach__label t-meta">{label}</span>
                <span className="reach__value">{value}</span>
                <span className="reach__note">{note}</span>
              </span>
              <span className="reach__go" aria-hidden="true">
                <ArrowUpRight size={16} strokeWidth={1.75} />
              </span>
              {external && <span className="sr-only"> (opens in a new tab)</span>}
            </a>
          </li>
        ))}
      </ul>
      <div className="reach__foot">
        <span className="reach__reply">
          <span className="qe__live" aria-hidden="true" /> Replies within a day
        </span>
        <span className="reach__clock">
          Mathura <strong>{now}</strong> IST
        </span>
      </div>
    </div>
  );
}

const NEXT = [
  {
    title: "We read and reply",
    body: "Within 24 hours, with questions about your goals rather than a sales script.",
  },
  {
    title: "A first conversation",
    body: "A call or a written exchange, whichever suits you, to understand the business, the users and the timing.",
  },
  {
    title: "A clear proposal",
    body: "Scope, timeline and cost in writing, so you can decide with everything in front of you.",
  },
];

const EMPTY = { name: "", email: "", company: "", phone: "", services: [], budget: "", details: "" };

/* Any mix of project types, kept in the order they are listed. */
function toggleService(list, option) {
  if (list.includes(option)) return list.filter((o) => o !== option);
  return SERVICE_OPTIONS.filter((o) => o === option || list.includes(o));
}

function serviceSummary(list) {
  if (list.length <= 2) return list.join(" and ");
  return `${list[0]}, ${list[1]} and ${list.length - 2} more`;
}

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Enter your name.";
  if (!v.email.trim()) e.email = "Enter your email address so we can reply.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
    e.email = "Check the email address. It should look like name@company.com.";
  // Phone is not required; when given it should look like a real number.
  const phone = v.phone.trim();
  const digits = phone.replace(/\D/g, "").length;
  if (phone && (!/^[+\d\s().-]+$/.test(phone) || digits < 7 || digits > 15))
    e.phone = "Check the phone number. Include the country code, for example +1 202 555 0143.";
  if (!v.services.length) e.services = "Choose at least one project type, or Other.";
  if (!v.details.trim()) e.details = "Tell us a little about the project.";
  return e;
}

function buildEmail(v) {
  const subject = `Project enquiry: ${serviceSummary(v.services)}${v.company ? ` for ${v.company}` : ""}`;
  const lines = [
    "Hello KYCreatives,",
    "",
    v.details.trim(),
    "",
    "---",
    `Name: ${v.name.trim()}`,
    `Email: ${v.email.trim()}`,
    v.company.trim() ? `Company or website: ${v.company.trim()}` : null,
    v.phone.trim() ? `Phone: ${v.phone.trim()}` : null,
    `Project type: ${v.services.join(", ")}`,
    v.budget.trim() ? `Budget: ${v.budget.trim()}` : null,
  ].filter((l) => l !== null);
  const body = lines.join("\n");
  return { subject, body, href: `mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` };
}

function Field({ id, label, optional, error, hint, children }) {
  return (
    <div className={`field ${error ? "has-error" : ""}`}>
      <label htmlFor={id} className="field__label">
        {label}
        {optional && <span className="field__opt"> (optional)</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="field__hint">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="field__error">
          <AlertCircle size={16} strokeWidth={1.75} aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

function EnquiryForm() {
  const base = useId();
  const id = (k) => `${base}-${k}`;
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [toast, setToast] = useState(null);
  const closeToast = useCallback(() => setToast(null), []);
  const botRef = useRef(null);
  const [draft, setDraft] = useState(null);
  const summaryRef = useRef(null);
  const resultRef = useRef(null);

  const set = (k) => (e) => {
    const next = { ...values, [k]: e.target.value };
    setValues(next);
    if (submitted) setErrors(validate(next));
  };

  const toggle = (option) => {
    const next = { ...values, services: toggleService(values.services, option) };
    setValues(next);
    if (submitted) setErrors(validate(next));
  };

  const describedBy = (k, hint) =>
    [hint && `${id(k)}-hint`, errors[k] && `${id(k)}-error`].filter(Boolean).join(" ") || undefined;

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      setToast(formErrorToast(errs));
      requestAnimationFrame(() => document.getElementById(id(Object.keys(errs)[0]))?.focus());
      return;
    }
    send(buildEmail(values));
  };

  // Sends the enquiry to /api/contact. On success the form is replaced by a
  // confirmation on the page; on failure nothing is lost and the visitor can
  // try again or email us.
  const send = async (d) => {
    setStatus("sending");
    setToast(null);
    const v = values;
    try {
      await sendEnquiry({
        kind: "enquiry",
        subject: d.subject,
        botcheck: botRef.current?.checked || false,
        name: v.name.trim(),
        email: v.email.trim(),
        phone: v.phone.trim(),
        message: v.details.trim(),
        company: v.company.trim(),
        services: v.services.join(", "),
        budget: v.budget.trim(),
      });
      setDraft({ name: v.name.trim().split(/\s+/)[0], email: v.email.trim() });
      setValues(EMPTY);
      setErrors({});
      setSubmitted(false);
      setStatus("sent");
      setToast({ id: Date.now(), tone: "success", title: "Enquiry sent", text: "Thank you. We will reply within 24 hours." });
      requestAnimationFrame(() => resultRef.current?.focus());
    } catch (err) {
      setStatus("idle");
      if (err.fields) setErrors((e) => ({ ...e, ...err.fields }));
      setToast({
        id: Date.now(),
        tone: "error",
        title: "Your enquiry was not sent",
        text: "Something went wrong on the way. Your answers are still in the form, so you can try again.",
        action: { label: `Or email ${ENQUIRY_EMAIL}`, href: `mailto:${ENQUIRY_EMAIL}` },
      });
    }
  };

  const errorList = Object.entries(errors);

  if (status === "sent" && draft) {
    return (
      <div className="form-result" ref={resultRef} tabIndex={-1} role="status">
        <Toast toast={toast} onClose={closeToast} />
        <CheckCircle2 size={28} strokeWidth={1.5} aria-hidden="true" className="form-result__icon" />
        <h2 className="t-h3">Thank you, {draft.name}. Your enquiry is with us.</h2>
        <p>
          We will reply to <strong>{draft.email}</strong> within 24 hours.
        </p>
        <p className="t-muted">If it is urgent, call or WhatsApp us on {company.phoneDisplay}.</p>
        <div className="form-result__actions">
          <button
            className="link-u"
            onClick={() => {
              setStatus("idle");
              setDraft(null);
            }}
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate aria-describedby={`${base}-note`}>
      <Toast toast={toast} onClose={closeToast} />
      {/* Spam trap: hidden from people, ticked only by bots */}
      <input
        ref={botRef}
        type="checkbox"
        name="botcheck"
        className="form__trap"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <div className="form__head">
        <p className="form__title">Project enquiry</p>
        <p className="form__meta form__reply t-meta">
          <span className="qe__live" aria-hidden="true" /> Replies within a day
        </p>
      </div>
      {submitted && errorList.length > 0 && (
        <div className="form-errors" ref={summaryRef} tabIndex={-1} role="alert">
          <p>
            <strong>
              {errorList.length === 1 ? "One thing to fix" : `${errorList.length} things to fix`} before{" "}
              "we can send your enquiry":
            </strong>
          </p>
          <ul>
            {errorList.map(([k, msg]) => (
              <li key={k}>
                <a href={`#${id(k)}`}>{msg}</a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <fieldset className="form__set">
        <legend className="form__legend">
          About you
        </legend>
      <div className="form__row">
        <Field id={id("name")} label="Name" error={errors.name}>
          <input
            id={id("name")}
            name="name"
            autoComplete="name"
            placeholder="John Cena"
            value={values.name}
            onChange={set("name")}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy("name")}
          />
        </Field>
        <Field id={id("email")} label="Work email" error={errors.email}>
          <input
            id={id("email")}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={set("email")}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
          />
        </Field>
      </div>

      <div className="form__row">
        <Field id={id("company")} label="Company or website" optional>
          <input
            id={id("company")}
            name="company"
            autoComplete="organization"
            value={values.company}
            onChange={set("company")}
          />
        </Field>
        <Field id={id("phone")} label="Phone" error={errors.phone}>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+1 202 555 0143"
            value={values.phone}
            onChange={set("phone")}
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy("phone")}
          />
        </Field>
      </div>
      </fieldset>

      <fieldset className="form__set">
        <legend className="form__legend">
          Your project
        </legend>
      <fieldset className={`field choice ${errors.services ? "has-error" : ""}`}>
        <legend className="field__label choice__legend" id={`${id("services")}-label`}>
          <span>Project type</span>
          <span className="choice__count" aria-live="polite">
            {values.services.length > 0 ? `${values.services.length} selected` : ""}
          </span>
        </legend>
        <p id={`${id("services")}-hint`} className="field__hint">
          Choose all that apply.
        </p>
        <div
          id={id("services")}
          role="group"
          aria-labelledby={`${id("services")}-label`}
          aria-invalid={!!errors.services}
          aria-describedby={describedBy("services", true)}
          tabIndex={-1}
          className="choice__grid"
        >
          {SERVICE_OPTIONS.map((o) => {
            const Icon = SERVICE_ICON[o] || HelpCircle;
            return (
              <label key={o} className={`choice__item ${o === OTHER ? "choice__item--alt" : ""} ${o.length > 24 ? "choice__item--wide" : ""}`}>
                <input
                  type="checkbox"
                  name="services"
                  value={o}
                  checked={values.services.includes(o)}
                  onChange={() => toggle(o)}
                />
                <span className="choice__box">
                  <span className="choice__icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.6} />
                  </span>
                  <span className="choice__name">{o}</span>
                  <span className="choice__tick" aria-hidden="true">
                    <Check size={13} strokeWidth={3} />
                  </span>
                </span>
              </label>
            );
          })}
        </div>
        {errors.services && (
          <p id={`${id("services")}-error`} className="field__error">
            <AlertCircle size={16} strokeWidth={1.75} aria-hidden="true" />
            {errors.services}
          </p>
        )}
      </fieldset>
      <Field id={id("budget")} label="Budget" optional>
        <input
          id={id("budget")}
          name="budget"
          value={values.budget}
          onChange={set("budget")}
          placeholder="e.g. INR 5,00,000 to 8,00,000"
          aria-describedby={describedBy("budget")}
        />
      </Field>

      <Field
        id={id("details")}
        label="Project details"
        error={errors.details}
        hint="What do you want to build or improve, and by when?"
      >
        <textarea
          id={id("details")}
          name="details"
          rows={6}
          value={values.details}
          onChange={set("details")}
          aria-invalid={!!errors.details}
          aria-describedby={describedBy("details", true)}
        />
      </Field>
      </fieldset>

      <div className="form__foot">
        <div className="form__note" id={`${base}-note`}>
          <Info size={16} strokeWidth={1.75} aria-hidden="true" />
          <p>
            Your enquiry goes straight to our team. We reply within 24 hours. See how we handle your details in our{" "}
            <Link to="/privacy-policy">privacy policy</Link>.
          </p>
        </div>
        <button
          type="submit"
          className={`btn btn--primary form__submit ${status === "sending" ? "is-busy" : ""}`}
          disabled={status === "sending"}
          aria-busy={status === "sending"}
        >
          <span>{status === "sending" ? "Sending" : "Send enquiry"}</span>
          {status === "sending" ? (
            <span className="form__spinner" aria-hidden="true" />
          ) : (
            <Send size={18} strokeWidth={1.75} aria-hidden="true" className="btn__icon" />
          )}
        </button>
      </div>
    </form>
  );
}

export default function Contact() {
  usePageMeta({
    fullTitle: "Contact KYCreatives | Start Your Website, App or Software Project",
    description:
      "Contact KYCreatives to discuss website development, e-commerce, mobile apps and custom software. Tell us about your project and get started.",
    ogTitle: "Contact KYCreatives | Let's Discuss Your Project",
    ogDescription: "Get in touch with KYCreatives about your website, e-commerce store, mobile app or custom software project.",
  });

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "@id": `${ORIGIN}/contact#page`,
          url: `${ORIGIN}/contact`,
          name: "Contact KYCreatives",
          description:
            "Contact KYCreatives to discuss website development, e-commerce, mobile apps and custom software.",
          isPartOf: { "@id": `${ORIGIN}/#website` },
          about: { "@id": `${ORIGIN}/#organization` },
          mainEntity: { "@id": `${ORIGIN}/#organization` },
        }}
      />
      <PageHero
        theme="ink"
        kicker="Contact"
        kickerTone="aqua"
        lines={["Tell us what", "you want to build."]}
        lead="Tell us about your business, the product or website you want to build, and what you want to achieve. Our team will review your requirements, ask the right questions and help you plan the next step."
        className="phero--contact"
        art={
          <>
            <Glow />
            <Arcs color="#E4DBFF" />
          </>
        }
        aside={<ReachCard />}
      >
        <div className="phero__actions" data-reveal="up" data-delay="0.3">
          <Button href="#enquiry" variant="flame">
            Start the enquiry
          </Button>
          <Button href={`mailto:${company.email}`} variant="ghost">
            Email us
          </Button>
        </div>
        <p className="phero__note t-meta" data-reveal="up" data-delay="0.35">
          <span>First reply within 24 hours</span>
          <span>Clients worldwide</span>
        </p>
      </PageHero>

      <section className="contact section" data-tone="light" aria-label="Contact details and enquiry form">
        <div className="container contact__grid">
          <aside className="contact__details" data-reveal="up">
            <div className="contact__intro">
              <p className="kicker kicker--dusk t-meta">Project enquiry</p>
              <h2 className="contact__title">Prefer to write it down?</h2>
              <p className="t-muted">
                Tell us a little about your business and what you want to build. We’ll review your requirements and get back to you
                with any questions and a clear next step.
              </p>
              <p className="contact__explore">
                Still exploring? See what we build:{" "}
                <Link to="/services/website-development">websites</Link>,{" "}
                <Link to="/services/ecommerce-development">e-commerce</Link>,{" "}
                <Link to="/services/mobile-app-development">mobile apps</Link> and{" "}
                <Link to="/services/custom-software-development">custom software</Link>. Or browse our{" "}
                <Link to="/portfolio">website portfolio</Link>, <Link to="/portfolio/apps">app portfolio</Link> and{" "}
                <Link to="/about">who we are</Link>.
              </p>
              <dl className="contact__facts">
                <div>
                  <dt>First reply</dt>
                  <dd>24h</dd>
                </div>
                <div>
                  <dt>Building for the web since</dt>
                  <dd>{company.foundedYear}</dd>
                </div>
              </dl>
            </div>

            <div className="scard">
              <div className="scard__studio">
                <span className="contact__icon" aria-hidden="true">
                  <MapPin size={18} strokeWidth={1.6} />
                </span>
                <div>
                  <p className="scard__label t-meta">{company.address.label}</p>
                  <address>
                    <a href={company.address.map} target="_blank" rel="noopener noreferrer" className="contact__map">
                      {company.address.lines.map((l) => (
                        <span key={l}>{l}</span>
                      ))}
                      <span className="contact__map-cta">
                        View on Google Maps <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </address>
                </div>
              </div>

              <ul role="list" className="scard__rows contact__dup">
                <li>
                  <a href={`mailto:${company.email}`}>
                    <Mail size={16} strokeWidth={1.6} aria-hidden="true" />
                    <span>{company.email}</span>
                    <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" className="scard__go" />
                  </a>
                </li>
                <li>
                  <a href={company.phoneHref}>
                    <Phone size={16} strokeWidth={1.6} aria-hidden="true" />
                    <span>{company.phoneDisplay}</span>
                    <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" className="scard__go" />
                  </a>
                </li>
                <li>
                  <a href={company.whatsapp} target="_blank" rel="noopener noreferrer">
                    <MessageCircle size={16} strokeWidth={1.6} aria-hidden="true" />
                    <span>Message us on WhatsApp</span>
                    <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" className="scard__go" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              </ul>

              <div className="scard__social">
                <p className="scard__label t-meta">Follow KYCreatives</p>
                <ul role="list" className="scard__icons">
                  {social.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`KYCreatives on ${s.label} (opens in a new tab)`}
                        title={s.label}
                      >
                        <SocialIcon name={s.label} size={18} brand />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="scard__foot">
                <span className="t-meta">Client reviews</span>
                <a href={reviewLinks.trustpilot} target="_blank" rel="noopener noreferrer">
                  Trustpilot
                  <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <a href={reviewLinks.google} target="_blank" rel="noopener noreferrer">
                  Google
                  <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            </div>
          </aside>

          <div className="contact__form" id="enquiry" data-reveal="up" data-delay="0.1">
            <EnquiryForm />
          </div>
        </div>
      </section>

      <PartnersStrip />
      <section className="cnext cnx section grain" data-tone="color" aria-labelledby="cnext-title">
        <div className="cta__rings cnext__rings" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="container cnx__grid">
          <div className="cnx__intro">
            <p className="kicker kicker--ink t-meta">What happens next</p>
            <h2 id="cnext-title" className="cnx__title">
              From first message to a clear plan.
            </h2>
            <p className="cnx__lead" data-reveal="up">
              No sales script and no chasing. Your message reaches the people who will plan and build the work, and you get a
              straight answer on what it takes.
            </p>
            <div className="cnx__promise" data-reveal="up">
              <strong>24h</strong>
              <span>
                <b>First reply, guaranteed</b>
                From the team that will do the work
              </span>
            </div>
          </div>
          <ol role="list" className="cnx__steps" data-stagger="">
            {NEXT.map((n, i) => (
              <li key={n.title} className="cnx__step">
                <span className="cnx__num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="cnx__card">
                  <h3 className="cnx__h">{n.title}</h3>
                  <p>{n.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
