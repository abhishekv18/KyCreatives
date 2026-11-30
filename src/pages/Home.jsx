import { usePageMeta } from "../hooks/usePageMeta";
import Hero from "./home/Hero";
import Manifesto from "./home/Manifesto";
import ClientBand from "./home/ClientBand";
import Positioning from "./home/Positioning";
import Work from "./home/Work";
import ServicesIndex from "./home/ServicesIndex";
import TechPartners from "./home/TechPartners";
import Process from "./home/Process";
import Testimonials from "./home/Testimonials";
import Partners from "./home/Partners";
import MarketingPartner from "./home/MarketingPartner";
import ContactCTA from "../components/ui/ContactCTA";

/*
  Colour rhythm of the homepage, as chapters of rising intensity:
  Ink hero -> White studio sheet with the client names -> partners and Ink work
  -> Cloud services with colour stages -> Violet process -> Cloud quotes and
  principles -> Flame CTA -> Ink footer.
*/
export default function Home() {
  usePageMeta({
    fullTitle: "Website & Software Development Company | KY Creatives",
    description:
      "KY Creatives designs and develops e-commerce websites, mobile apps and custom software for ambitious businesses worldwide.",
    ogTitle: "Website, E-commerce & Application Development | KY Creatives",
    ogDescription:
      "Explore e-commerce websites, mobile applications and custom software built by KY Creatives for growing businesses.",
  });

  return (
    <>
      {/* The hero holds still while the manifesto sheet slides over it. */}
      <div className="opening">
        <Hero />
        <Manifesto />
        <ClientBand />
      </div>
      <TechPartners />
      <Work />
      <ServicesIndex />
      <Process />
      <Testimonials />
      <Partners />
      <Positioning />
      <MarketingPartner />
      <ContactCTA
        lines={["Have a website, app or", "software project in mind?"]}
        lead="Tell us what your business needs to build. Share a few details and our team will discuss the next steps with you."
      />
    </>
  );
}
