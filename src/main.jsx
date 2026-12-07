import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Fonts are self-hosted (no third-party request), only the weights the brand uses.
import "@fontsource/libre-baskerville/400.css";
import "@fontsource/libre-baskerville/600.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/700.css";

import "./styles/tokens.css";
import "./styles/global.css";
import "./styles/components.css";
import "./styles/layout.css";
import "./styles/visuals.css";
import "./styles/hero-fit.css";
import "./styles/chrome.css";
import "./styles/pages.css";
import "./styles/inner.css";
import "./styles/service-blocks.css";
import "./styles/services.css";
import "./styles/portfolio.css";
import "./styles/laptop.css";
import "./styles/tech.css";
import "./styles/apps.css";
import "./styles/partners.css";
import "./styles/rhythm.css";

import App from "./App";
import { trackContactClicks } from "./lib/analytics";

// A refresh always opens at the top of the page, rather than where the
// browser last left it; links to an #anchor still land on their section.
if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
if (!window.location.hash) window.scrollTo(0, 0);
window.addEventListener("beforeunload", () => window.scrollTo(0, 0));

// phone, email and WhatsApp clicks are reported to analytics once it is installed
trackContactClicks();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
