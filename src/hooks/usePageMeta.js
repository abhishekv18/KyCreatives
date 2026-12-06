import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ssrHead } from "../lib/ssrHead";

const SITE = "KYCreatives";
const ORIGIN = "https://www.kycreatives.com";
const DEFAULT_IMAGE = {
  src: "/og/kycreatives-website-software-development.jpg",
  alt: "KYCreatives: website, e-commerce and application development for growing businesses",
};

function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    const [, key, name] = selector.match(/\[(name|property)="([^"]+)"\]/);
    el.setAttribute(key, name);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/**
 * Everything a page puts in <head>, worked out once. The browser applies it
 * in an effect; the build-time pre-render writes it straight into the HTML.
 */
export function pageHead(pathname, { title, fullTitle, description, ogTitle, ogDescription, ogImage, ogImageAlt, noindex = false }) {
  const full = fullTitle || (title ? `${title} | ${SITE}` : `${SITE} | E-commerce, Mobile Apps & Custom Software`);
  // one self-referencing canonical per route, without a trailing slash
  const path = pathname !== "/" ? pathname.replace(/\/+$/, "") : "/";
  const url = `${ORIGIN}${path}`;
  const shareTitle = ogTitle || full;
  return {
    title: full,
    description,
    canonical: url,
    robots: noindex ? "noindex, follow" : "index, follow, max-image-preview:large",
    noindex,
    ogTitle: shareTitle,
    ogDescription: ogDescription || description,
    // a page may have its own 1200 x 630 social image; otherwise the site default
    ogImage: `${ORIGIN}${ogImage || DEFAULT_IMAGE.src}`,
    ogImageAlt: ogImage ? ogImageAlt || shareTitle : DEFAULT_IMAGE.alt,
  };
}

/** Page meta for a service page, from its entry in data/services. */
export function useServiceMeta(service, extra = {}) {
  const m = service.meta;
  usePageMeta({
    title: m.title,
    fullTitle: m.fullTitle,
    description: m.description,
    ogTitle: m.ogTitle,
    ogDescription: m.ogDescription,
    ogImage: m.ogImage,
    ogImageAlt: m.ogImageAlt,
    ...extra,
  });
}

/**
 * Sets the document title, description, canonical URL and social tags for a
 * route. `title` is suffixed with the site name; `fullTitle` is used as is.
 * `ogTitle` and `ogDescription` let a page phrase its social preview apart
 * from its search snippet. `noindex` keeps a page (such as the 404) out of
 * search results.
 */
export function usePageMeta(opts) {
  const { pathname } = useLocation();
  const { title, fullTitle, description, ogTitle, ogDescription, ogImage, ogImageAlt, noindex = false } = opts;

  // build-time pre-render: report the head instead of touching a document
  if (ssrHead.current) ssrHead.current.meta = pageHead(pathname, opts);

  useEffect(() => {
    const h = pageHead(pathname, { title, fullTitle, description, ogTitle, ogDescription, ogImage, ogImageAlt, noindex });
    document.title = h.title;
    setCanonical(h.canonical);
    setMeta('meta[property="og:url"]', "content", h.canonical);
    setMeta('meta[name="robots"]', "content", h.robots);
    if (h.description) setMeta('meta[name="description"]', "content", h.description);
    setMeta('meta[property="og:title"]', "content", h.ogTitle);
    setMeta('meta[name="twitter:title"]', "content", h.ogTitle);
    if (h.ogDescription) {
      setMeta('meta[property="og:description"]', "content", h.ogDescription);
      setMeta('meta[name="twitter:description"]', "content", h.ogDescription);
    }
    setMeta('meta[property="og:image"]', "content", h.ogImage);
    setMeta('meta[name="twitter:image"]', "content", h.ogImage);
    setMeta('meta[property="og:image:alt"]', "content", h.ogImageAlt);
  }, [title, fullTitle, description, ogTitle, ogDescription, ogImage, ogImageAlt, noindex, pathname]);
}
