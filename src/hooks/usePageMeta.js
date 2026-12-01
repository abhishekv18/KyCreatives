import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE = "KY Creatives";
const ORIGIN = "https://www.kycreatives.com";
const DEFAULT_IMAGE = {
  src: "/og/kycreatives-website-software-development.jpg",
  alt: "KY Creatives: website, e-commerce and application development for growing businesses",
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

/** Page meta for a service page, from its entry in data/services. */
export function useServiceMeta(service) {
  const m = service.meta;
  usePageMeta({
    title: m.title,
    fullTitle: m.fullTitle,
    description: m.description,
    ogTitle: m.ogTitle,
    ogDescription: m.ogDescription,
    ogImage: m.ogImage,
    ogImageAlt: m.ogImageAlt,
  });
}

/**
 * Sets the document title, description, canonical URL and social tags for a
 * route. `title` is suffixed with the site name; `fullTitle` is used as is.
 * `ogTitle` and `ogDescription` let a page phrase its social preview apart
 * from its search snippet. `noindex` keeps a page (such as the 404) out of
 * search results.
 */
export function usePageMeta({ title, fullTitle, description, ogTitle, ogDescription, ogImage, ogImageAlt, noindex = false }) {
  const { pathname } = useLocation();

  useEffect(() => {
    const full = fullTitle || (title ? `${title} | ${SITE}` : `${SITE} | E-commerce, Mobile Apps & Custom Software`);
    document.title = full;

    // one self-referencing canonical per route, without a trailing slash
    const path = pathname !== "/" ? pathname.replace(/\/+$/, "") : "/";
    const url = `${ORIGIN}${path}`;
    setCanonical(url);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[name="robots"]', "content", noindex ? "noindex, follow" : "index, follow, max-image-preview:large");

    if (description) setMeta('meta[name="description"]', "content", description);
    const shareTitle = ogTitle || full;
    const shareDescription = ogDescription || description;
    setMeta('meta[property="og:title"]', "content", shareTitle);
    setMeta('meta[name="twitter:title"]', "content", shareTitle);
    if (shareDescription) {
      setMeta('meta[property="og:description"]', "content", shareDescription);
      setMeta('meta[name="twitter:description"]', "content", shareDescription);
    }

    // a page may have its own 1200 x 630 social image; otherwise the site default
    const image = `${ORIGIN}${ogImage || DEFAULT_IMAGE.src}`;
    setMeta('meta[property="og:image"]', "content", image);
    setMeta('meta[name="twitter:image"]', "content", image);
    setMeta('meta[property="og:image:alt"]', "content", ogImage ? ogImageAlt || shareTitle : DEFAULT_IMAGE.alt);
  }, [title, fullTitle, description, ogTitle, ogDescription, ogImage, ogImageAlt, noindex, pathname]);
}
