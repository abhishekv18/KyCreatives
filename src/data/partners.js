// KY Creatives' clients, in the order of the KY Creatives Linktree, with BrandGap
// and MaaCubs at the end. Each logo
// is taken from the client's own live website header, with that header's
// background, so it is shown as a small rounded tile.

import { projectBySlug } from "./projects";

const logo = (slug) => `/images/partners/${slug}.webp`;

// Each logo links to the client's live website, taken from the portfolio so
// the two never disagree. MaaCubs is an app, so its site is set here.
const SITE = { maacubs: "https://www.maacubs.com/" };
const urlFor = (image) => {
  const slug = image.replace("/images/partners/", "").replace(".webp", "");
  return SITE[slug] || projectBySlug[slug]?.liveUrl;
};

export const partners = [
  { name: "The Decorshed", image: logo("thedecorshed") },
  { name: "Ramy's Professional", image: logo("ramysprofessional") },
  { name: "Vibha Designs", image: logo("vibhadesigns") },
  { name: "The Label by Siya", image: logo("thelabelbysiya") },
  // the live logo is white, so it sits on a deep rose tile
  { name: "Rugs & Roses", image: logo("rugsandroses") },
  { name: "Dudle Fashion", image: logo("dudle") },
  { name: "Pets Way", image: logo("petsway") },
  { name: "Shabdmail News", image: logo("shabdmailnews") },
  { name: "Coach Shivangi Kaur", image: logo("shivangikaur") },
  { name: "Abhinay Builders", image: logo("abhinaybuilders") },
  { name: "Property Box", image: logo("property-box") },
  { name: "Pink Dinosaur", image: logo("pinkdinosaur") },
  { name: "Coupon Volume", image: logo("couponvolume") },
  { name: "Sarv Dharam Sewa Sangh", image: logo("sarvdharamsewasangh") },
  { name: "Big Brother Visa", image: logo("bigbrothervisa") },
  { name: "Not a Hoax", image: logo("notahoax") },
  { name: "Maa Pitambara Pragya Peeth", image: logo("maapitambara") },
  { name: "BrandGap", image: logo("brandgap") },
  { name: "MaaCubs Healthcare", image: logo("maacubs") },
].map((p) => ({ ...p, shape: "tile", url: urlFor(p.image) }));
