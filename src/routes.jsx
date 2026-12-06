import { Navigate } from "react-router-dom";
import Layout from "./components/layout/Layout";

/*
  The site's routes, shared by the browser app (which loads pages on demand)
  and the build-time pre-render (which imports them directly). `P` maps page
  names to their components.
*/
export function buildRoutes(P) {
  return [
    {
      element: <Layout />,
      children: [
        { path: "/", element: <P.Home /> },
        { path: "/about", element: <P.About /> },
        { path: "/about-us", element: <Navigate to="/about" replace /> },
        { path: "/contact", element: <P.Contact /> },
        { path: "/portfolio", element: <P.Portfolio /> },
        { path: "/portfolio/apps", element: <P.Apps /> },
        { path: "/partners", element: <P.Partners /> },

        // services, at their new addresses
        { path: "/services/ecommerce-development", element: <P.D2C /> },
        { path: "/services/mobile-app-development", element: <P.MobileApps /> },
        { path: "/services/custom-software-development", element: <P.Portals /> },
        { path: "/services/website-development", element: <P.WebAppsWebsites /> },
        // earlier addresses keep working (the server also redirects them)
        { path: "/services/d2c", element: <Navigate to="/services/ecommerce-development" replace /> },
        { path: "/services/mobile-apps", element: <Navigate to="/services/mobile-app-development" replace /> },
        { path: "/services/portals", element: <Navigate to="/services/custom-software-development" replace /> },
        { path: "/services/custom-software", element: <Navigate to="/services/custom-software-development" replace /> },
        { path: "/services/web-apps-websites", element: <Navigate to="/services/website-development" replace /> },
        { path: "/services/marketing", element: <P.Marketing /> },
        { path: "/services/design-graphics", element: <P.DesignGraphics /> },
        { path: "/privacy-policy", element: <P.PrivacyPolicy /> },
        { path: "/terms-and-conditions", element: <P.Terms /> },
        { path: "/refunds-and-cancellation", element: <P.Refunds /> },
        { path: "*", element: <P.NotFound /> },
      ],
    },
  ];
}
