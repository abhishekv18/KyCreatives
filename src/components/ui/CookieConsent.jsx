import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { whenReady } from "../../lib/motion";
import { getConsent, setConsent, OPEN_EVENT } from "../../lib/consent";

const VISIBLE_MS = 9000; // how long the note stays before it slips away
const SEEN_KEY = "kyc-consent-seen"; // this visit only: one note per visit, not per page

function seenThisVisit() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    // storage blocked: the note may show again on the next page
  }
}

/**
 * A small cookie note, bottom left. It appears once per visit after the
 * loader, hides itself after a few seconds (pausing while hovered or focused)
 * and never blocks the page. Until the visitor taps "Accept", analytics and
 * ad storage stay off. "Cookie settings" in the footer brings it back.
 */
export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false); // drives the enter/leave transition
  const timer = useRef(0);
  const paused = useRef(false);

  const close = () => {
    clearTimeout(timer.current);
    setShown(false);
    setTimeout(() => setOpen(false), 320);
  };

  const startTimer = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      if (!paused.current) close();
    }, VISIBLE_MS);
  };

  const show = () => {
    markSeen();
    setOpen(true);
    requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
    startTimer();
  };

  useEffect(() => {
    let alive = true;
    if (!getConsent() && !seenThisVisit()) {
      whenReady().then(() => setTimeout(() => alive && show(), 1400));
    }
    const reopen = () => show();
    window.addEventListener(OPEN_EVENT, reopen);
    return () => {
      alive = false;
      clearTimeout(timer.current);
      window.removeEventListener(OPEN_EVENT, reopen);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const choose = (choice) => {
    setConsent(choice);
    close();
  };

  const hold = () => {
    paused.current = true;
    clearTimeout(timer.current);
  };
  const release = () => {
    paused.current = false;
    startTimer();
  };

  if (!open) return null;

  return (
    <section
      className={`cc${shown ? " is-shown" : ""}`}
      aria-label="Cookie preferences"
      onMouseEnter={hold}
      onMouseLeave={release}
      onFocus={hold}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) release();
      }}
    >
      <p className="cc__text">
        We use cookies to understand how the site is used.{" "}
        <Link to="/privacy-policy" className="cc__link">
          Privacy policy
        </Link>
      </p>
      <div className="cc__actions">
        <button type="button" className="cc__btn cc__btn--ghost" onClick={() => choose("denied")}>
          Decline
        </button>
        <button type="button" className="cc__btn" onClick={() => choose("granted")}>
          Accept
        </button>
      </div>
      <button type="button" className="cc__close" onClick={close} aria-label="Close cookie note">
        <X size={14} strokeWidth={1.75} aria-hidden="true" />
      </button>
    </section>
  );
}
