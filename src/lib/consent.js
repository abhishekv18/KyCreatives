/*
  Cookie consent (Google Consent Mode v2).

  index.html sets every storage type to "denied" before Tag Manager loads, and
  re-applies a saved choice straight away. The banner (CookieConsent.jsx)
  records the visitor's choice here: it is saved in this browser, sent to
  Google tags as a consent update, and announced to GTM as a
  `cookie_consent_update` event. The footer's "Cookie settings" reopens it.
*/
const KEY = "kyc-consent";
export const OPEN_EVENT = "kyc:open-cookie-settings";

export function getConsent() {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function setConsent(choice) {
  const granted = choice === "granted";
  try {
    localStorage.setItem(KEY, granted ? "granted" : "denied");
  } catch {
    // private mode or blocked storage: the choice still applies to this visit
  }
  const value = granted ? "granted" : "denied";
  window.dataLayer = window.dataLayer || [];
  // Consent commands must reach the dataLayer as an `arguments` object (what
  // gtag() pushes); index.html defines gtag, this is a fallback only.
  const gtag =
    typeof window.gtag === "function"
      ? window.gtag
      : function () {
          window.dataLayer.push(arguments); // eslint-disable-line prefer-rest-params
        };
  gtag("consent", "update", { ad_storage: value, ad_user_data: value, ad_personalization: value, analytics_storage: value });
  window.dataLayer.push({ event: "cookie_consent_update", cookie_consent: value });
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}
