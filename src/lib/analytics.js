/*
  Site events for Google Tag Manager (GTM-M6J9XXNB, installed in index.html).
  Each is pushed to the dataLayer as { event, ...params }, the shape GTM
  custom-event triggers listen for. Tags fire according to the visitor's
  cookie choice (Consent Mode, see src/lib/consent.js).

  Events sent:
    generate_lead     a form was sent successfully (form: enquiry, consultation, partner, question)
    contact_click     a phone, email or WhatsApp link was used (method: phone, email, whatsapp)
*/
export function track(event, params = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

/* One listener for every phone, email and WhatsApp link on the site. */
export function trackContactClicks() {
  const onClick = (e) => {
    const a = e.target.closest?.("a[href]");
    if (!a) return;
    const href = a.getAttribute("href") || "";
    let method = null;
    if (href.startsWith("tel:")) method = "phone";
    else if (href.startsWith("mailto:")) method = "email";
    else if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|wa\.link)\//.test(href)) method = "whatsapp";
    if (method) track("contact_click", { method, link_location: window.location.pathname });
  };
  document.addEventListener("click", onClick, { capture: true });
  return () => document.removeEventListener("click", onClick, { capture: true });
}
