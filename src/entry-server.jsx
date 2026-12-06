/*
  Build-time pre-render entry. Renders one route to HTML, with the same routes
  and pages as the browser app (imported directly rather than on demand), and
  returns the head data the page reported while rendering. Used only by
  scripts/prerender.mjs; never shipped to the browser.
*/
import { renderToString } from "react-dom/server";
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from "react-router-dom";
import { buildRoutes } from "./routes";
import { ssrHead } from "./lib/ssrHead";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Portfolio from "./pages/Portfolio";
import Apps from "./pages/Apps";
import Partners from "./pages/Partners";
import D2C from "./pages/services/D2C";
import WebAppsWebsites from "./pages/services/WebAppsWebsites";
import MobileApps from "./pages/services/MobileApps";
import Portals from "./pages/services/Portals";
import Marketing from "./pages/services/Marketing";
import DesignGraphics from "./pages/services/DesignGraphics";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Terms from "./pages/TermsAndConditions";
import Refunds from "./pages/RefundsAndCancellation";
import NotFound from "./pages/NotFound";

const routes = buildRoutes({
  Home,
  About,
  Contact,
  Portfolio,
  Apps,
  Partners,
  D2C,
  WebAppsWebsites,
  MobileApps,
  Portals,
  Marketing,
  DesignGraphics,
  PrivacyPolicy,
  Terms,
  Refunds,
  NotFound,
});

export async function render(url) {
  const handler = createStaticHandler(routes);
  const context = await handler.query(new Request(`https://www.kycreatives.com${url}`));
  const router = createStaticRouter(handler.dataRoutes, context);
  ssrHead.current = { meta: null, jsonld: [] };
  try {
    const html = renderToString(<StaticRouterProvider router={router} context={context} hydrate={false} />);
    return { html, head: ssrHead.current };
  } finally {
    ssrHead.current = null;
  }
}
