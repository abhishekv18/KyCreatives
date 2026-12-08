import BrowserFrame from "../ui/BrowserFrame";
import { Arcs, Blueprint } from "../art/Art";
import { ShotPhone, PortalMock, CampaignSet, IdentitySet, DashboardMock, ConceptLabel } from "./Visuals";
import { shotSrc } from "../../data/projects";

/**
 * The staged visual for each service, used by the homepage service index.
 * Real client screens where they exist; labelled concepts otherwise.
 */
export default function ServiceVisual({ slug, compact = false }) {
  switch (slug) {
    case "d2c":
      return (
        <div className="sv sv--d2c">
          <ShotPhone src="/images/work/m-dudle-home.webp" alt="Dudle store on a phone, home page" />
          <ShotPhone src="/images/work/m-dudle-product.webp" alt="Dudle store on a phone, product page" />
          <p className="sv__cap t-meta">Live client store, dudle.in</p>
        </div>
      );
    case "web-apps-websites": {
      const s = shotSrc("pinkdinosaur", "wide");
      return (
        <div className="sv sv--web">
          <Blueprint />
          <div className="sv__site">
            <BrowserFrame domain="pinkdinosaur.co" {...s} sizes={compact ? "90vw" : "36vw"} alt="" ratio="16 / 10" />
          </div>
          <div className="sv__app">
            <DashboardMock />
          </div>
          <p className="sv__cap t-meta">Live client site, with a concept app screen</p>
        </div>
      );
    }
    case "mobile-apps":
      return (
        <div className="sv sv--mobile">
          <Arcs />
          <ShotPhone src="/images/apps/maacubs-2.webp" alt="MaaCubs app on a phone, choosing a care journey" className="mock-phone--bar" />
          <p className="sv__cap t-meta">Live client app, MaaCubs</p>
        </div>
      );
    case "portals":
      return (
        <div className="sv sv--portals">
          <PortalMock />
          {/* <p className="sv__cap">
            <ConceptLabel>Concept screen</ConceptLabel>
          </p> */}
        </div>
      );
    case "marketing":
      return (
        <div className="sv sv--marketing">
          <CampaignSet />
          <p className="sv__cap">
            <ConceptLabel>Concept creative</ConceptLabel>
          </p>
        </div>
      );
    default:
      return (
        <div className="sv sv--design">
          <IdentitySet />
          <p className="sv__cap t-meta">Our own identity, applied</p>
        </div>
      );
  }
}
