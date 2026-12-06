import { useEffect } from "react";
import { ssrHead } from "../../lib/ssrHead";

/**
 * Page-level structured data. Adds one JSON-LD script to <head> while the
 * page is shown and removes it when the visitor leaves, so every route
 * carries only its own markup (the site-wide Organization and WebSite graph
 * lives in index.html). A pre-rendered page already has its script in the
 * HTML; it is replaced, not duplicated, when the app starts.
 */
export default function JsonLd({ data }) {
  const json = JSON.stringify(data);

  // build-time pre-render: hand the data to the page writer
  if (ssrHead.current) ssrHead.current.jsonld.push(json);

  useEffect(() => {
    document.head.querySelectorAll('script[data-page][data-prerendered]').forEach((el) => el.remove());
    const el = document.createElement("script");
    el.type = "application/ld+json";
    el.dataset.page = "";
    el.textContent = json;
    document.head.appendChild(el);
    return () => el.remove();
  }, [json]);
  return null;
}
