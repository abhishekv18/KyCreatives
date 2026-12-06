# KYCreatives: website-wide SEO handover

Implementation record for the *Website-Wide Technical SEO* handoff (section 12, "Developer handover items").
Preferred site address: **https://www.kycreatives.com** (www, HTTPS), as decided for this project.

## 1. Rendering: every public page ships as real HTML

The site is a React app. A build step now renders every public page to static HTML before deployment
(`scripts/prerender.mjs`, using `src/entry-server.jsx` and the shared route list in `src/routes.jsx`).

Each page's HTML contains, before any JavaScript runs:

- its own `<title>`, meta description, canonical, robots, Open Graph and Twitter tags;
- its structured data;
- the full page content: one H1, headings, body copy, project names, contact details and standard `<a href>` links.

The browser app then starts on top exactly as before. The first paint is the existing loading screen, so
visitors see no change. Without JavaScript the page reads in full (the loading screen is hidden by a
`<noscript>` rule). Link previews on WhatsApp, LinkedIn and Facebook now use each page's own title and image.

Verified locally: all 13 live pages return 200 with 700 to 1,800 words of content, about 40 internal links
and exactly one H1 each; the app starts with no console errors and does not duplicate structured data.

**After deployment:** run each priority URL through Search Console *URL Inspection* and check the rendered
HTML and screenshot.

## 2. robots.txt

URL: https://www.kycreatives.com/robots.txt (source: `public/robots.txt`)

```
User-agent: *
Allow: /

Sitemap: https://www.kycreatives.com/sitemap.xml
```

Nothing public is blocked, including images, CSS and JavaScript. There is no staging environment on the
production domain. Vercel preview deployments are served on `*.vercel.app` addresses; keep those private
with Vercel's Deployment Protection if they should not be crawled.

## 3. XML sitemap

URL: https://www.kycreatives.com/sitemap.xml

- **Generated automatically on every build** from the page list in `scripts/prerender.mjs`. No manual editing.
- **Contents:** only indexable, canonical, live pages (13 URLs). Pages rendered with `noindex` (the 404 page,
  Marketing, Design & Graphics) and all redirected addresses are excluded automatically.
- **`lastmod`:** the date of the last git commit that changed that page's own files, so it moves only when
  the page's content changes, not on every deploy. If the build has no git history, `lastmod` is left out
  rather than guessed.
- **Adding a page:** add its route in `src/routes.jsx` and one line in `PAGES` in `scripts/prerender.mjs`.

URLs currently listed:

- https://www.kycreatives.com/
- https://www.kycreatives.com/services/website-development
- https://www.kycreatives.com/services/ecommerce-development
- https://www.kycreatives.com/services/mobile-app-development
- https://www.kycreatives.com/services/custom-software-development
- https://www.kycreatives.com/portfolio
- https://www.kycreatives.com/portfolio/apps
- https://www.kycreatives.com/about
- https://www.kycreatives.com/contact
- https://www.kycreatives.com/partners
- https://www.kycreatives.com/privacy-policy
- https://www.kycreatives.com/terms-and-conditions
- https://www.kycreatives.com/refunds-and-cancellation

**After deployment:** submit the sitemap in Google Search Console.

## 4. Redirects from the previous website

The old URL inventory came from the Internet Archive's index of kycreatives.com (109 addresses from the
previous WordPress site). Each old address with a relevant replacement goes to it in **one permanent
redirect**, from either hostname and with or without a trailing slash (`vercel.json`).

| Old URL | New destination |
|---|---|
| `/about-us` | `/about` |
| `/about-company` | `/about` |
| `/contacts` | `/contact` |
| `/our-services` | `/` |
| `/services` | `/` |
| `/terms-conditions` | `/terms-and-conditions` |
| `/refund_returns` | `/refunds-and-cancellation` |
| `/portfolio-grid` | `/portfolio` |
| `/portfolio-category/development` | `/portfolio` |
| `/portfolio-category/marketing` | `/portfolio` |
| `/portfolio-category/media` | `/portfolio` |
| `/index.html` | `/` |
| `/app-development` | `/services/mobile-app-development` |
| `/ecommerce-website` | `/services/ecommerce-development` |
| `/multi-vendor-marketplace` | `/services/ecommerce-development` |
| `/web-designing` | `/services/website-development` |
| `/website-designing` | `/services/website-development` |
| `/custom-website-designing` | `/services/website-development` |
| `/responsive-web-designing` | `/services/website-development` |
| `/corporate-website` | `/services/website-development` |
| `/landing-pages` | `/services/website-development` |
| `/real-estate-website` | `/services/website-development` |
| `/matrimonial-website` | `/services/website-development` |
| `/online-learning-website` | `/services/website-development` |
| `/website-development-services-for-digital-presence` | `/services/website-development` |
| `/advertising` | `/services/marketing` |
| `/ppc-advertising` | `/services/marketing` |
| `/search-engine-optimization` | `/services/marketing` |
| `/social-media-marketing` | `/services/marketing` |
| `/content-marketing` | `/services/marketing` |
| `/content-writing` | `/services/marketing` |
| `/online-repuatation-management` | `/services/marketing` |
| `/graphic-designing` | `/services/design-graphics` |
| `/graphic-designing-for-social-media` | `/services/design-graphics` |
| `/social-media-graphics` | `/services/design-graphics` |
| `/logo-designing` | `/services/design-graphics` |
| `/brochure-designing` | `/services/design-graphics` |
| `/business-card-designing` | `/services/design-graphics` |
| `/website-banner-designing` | `/services/design-graphics` |
| `/graphics-feed` | `/services/design-graphics` |
| `/promotional-videos` | `/services/design-graphics` |
| `/services/d2c` | `/services/ecommerce-development` |
| `/services/mobile-apps` | `/services/mobile-app-development` |
| `/services/portals` | `/services/custom-software-development` |
| `/services/custom-software` | `/services/custom-software-development` |
| `/services/web-apps-websites` | `/services/website-development` |

**Return a genuine 404 (no relevant replacement, deliberately not redirected to the homepage):**

- /blog/, /blogs/ and every blog post (for example /2023/03/08/best-website-development-services/, /evolution-of-website-development-to-ai/)
- /category/*, /author/* (blog archives)
- /shop/, /cart/, /my-account/*, /product/*, /product-category/*, /maintenance/, /thankyou/ (old shop)
- /portfolio/<old project> for projects no longer shown (aadi-boutique, camera-vale, crypto-app-project, healer-of-the-ages, honey-destinations, immersive-experience, krishna-kunj, pan-india-movers, panda-digital-solutions, shipping-folks, social-media-app, your-new-reality)
- /academy/, /superstay/*, /elements/, /elementskit-content/*, /ot_header_builders/*, /ot_footer_builders/*, /wp-login.php, and stray files (/integ.html, /me.html, /print.html, /tv.html, /web.html)

Other rules, also single-hop:
- any URL ending in `/` goes to the same address without it;
- `kycreatives.com/...` goes to `https://www.kycreatives.com/...` with the path kept;
- `/about.html`-style addresses go to the clean URL (Vercel `cleanUrls`).

Navigation, footer, body links, canonicals and the sitemap all use the final URLs directly.

**For single-hop redirects from the bare domain:** in Vercel → Settings → Domains, keep `kycreatives.com`
attached to this project *without* a dashboard redirect. `vercel.json` already sends it to www with the path
kept. A dashboard redirect would add a second hop in front of the old-URL rules.

## 5. Canonicals, indexability and status codes

- Every indexable page has a self-referencing canonical on `https://www.kycreatives.com`, without a trailing slash.
- All priority pages carry `index, follow`. There is no `X-Robots-Tag` header.
- `noindex` is used only on the 404 page and on Marketing and Design & Graphics, which are hidden from the
  site for now. They still open by direct link, and redirected old marketing and design URLs land on them.
  To bring them back, remove `noindex: true` from those two pages and add them to the sitemap list.
- Unknown URLs return a real **HTTP 404** with the branded not-found page (`dist/404.html`). The previous
  setup returned 200 for every address, including `/robots.txt` and `/sitemap.xml`; that catch-all rewrite
  has been removed.
- Duplicate variants (trailing slash, `.html`, bare domain) all resolve to one URL.

## 6. Structured data

One site-wide `Organization` (`@id` https://www.kycreatives.com/#organization) and one `WebSite` entity
live in `index.html`. Every other entity links to them by `@id`; no second company entity is created anywhere.

| Page | Types |
|---|---|
| All pages | Organization, WebSite |
| /about | AboutPage |
| /contact | ContactPage |
| Four service pages | Service (provider = Organization), BreadcrumbList, FAQPage (questions and answers match the visible accordion) |
| /portfolio | CollectionPage with ItemList (18 sites, in grid order), BreadcrumbList |
| /portfolio/apps | CollectionPage with ItemList of two MobileApplication entries (verified details only), BreadcrumbList |

There are no reviews, ratings, prices or download counts in the markup. BreadcrumbList is used only where a
breadcrumb is visible.

**After deployment:** validate with Google's Rich Results Test and validator.schema.org. FAQ rich results
are currently shown by Google only for government and health sites, so the FAQPage markup is accurate but
will not produce an FAQ snippet.

## 7. Internal linking

| From | Links to |
|---|---|
| Homepage | About, Contact, the four service pages, Website Portfolio; App Portfolio through the footer |
| Service pages | Related services, Contact, relevant work; Website and E-commerce also link to the full website portfolio; Mobile App and Custom Software link to the app portfolio case studies |
| Website Portfolio | Every project's live site, plus "App portfolio" |
| App Portfolio | MaaCubs website, Achievam Google Play listing, plus "See our website portfolio" |
| About | The four services, both portfolios, Contact |
| Contact | The four services, both portfolios, About |
| Footer (every page) | The four services, About, Contact, Website Portfolio, App Portfolio, Partners |

All are standard `<a href>` links, present in the pre-rendered HTML.

## 8. Images, fonts and accessibility

- Images are WebP, with `-sm` variants and `srcset` for portfolio and work screenshots, plus width and height or
  aspect-ratio on images to reserve space.
- Below-the-fold images are lazy-loaded; the hero images are not.
- Meaningful screenshots have descriptive alt text; decorative frames have empty alt.
- Fonts are self-hosted (DM Sans 400/500/700 and Libre Baskerville 400) with `font-display: swap`. There is
  no icon font; icons are inline SVG.

## 9. Performance and caching

- Fingerprinted build files (`/assets/*`) are cached for one year (`immutable`). Images, brand files and
  social images are cached for one week. robots.txt and sitemap.xml are cached for one hour.
- Vercel serves Brotli or Gzip compression and its CDN automatically.
- Pages other than the homepage load their code on demand.

**PageSpeed Insights:** these must be run against the live deployment and cannot be measured on a local
build. After deploying, test the homepage, About, Contact, the four service pages and both portfolios at
https://pagespeed.web.dev, and record LCP, INP and CLS.

## 10. Analytics and tracking

The site sends these events through `src/lib/analytics.js`. They go to `gtag` if GA4 is installed, or to
`dataLayer` for Google Tag Manager:

| Event | Fires when |
|---|---|
| `generate_lead` | an enquiry is confirmed sent by the form service (never on click or failed validation) |
| `contact_click` | an email, phone or WhatsApp link is used (`method`: email / phone / whatsapp) |
| `project_click` | a visitor opens a portfolio project's site or an app listing (`project_name`) |
| `portfolio_filter` | a portfolio filter is used (engagement only, not a conversion) |
| `partner_*` | Partners page: apply clicks, calculator changes, application start and confirmed submit, contact clicks |

**Google Tag Manager: installed.** Container `GTM-M6J9XXNB`, as specified in the *GTM Installation*
document.

- The head snippet sits at the top of `<head>` in `index.html`; the noscript iframe sits right after `<body>`.
- `index.html` is the one shared template: the build writes every page's HTML from it. Each live page and
  the 404 page carries exactly one copy of each snippet (verified on all 16 built files).
- No GA4 measurement ID, standalone `gtag.js`, second container or route-tracking code was added. The
  existing `window.dataLayer` is kept; the site's events are pushed to it and never replace it.
- Verified in a browser: the container loads once per page, only `GTM-M6J9XXNB` is present, and site events
  reach the dataLayer.

**Navigation type (for page-view setup):** the first page a visitor opens is a full document load. Moving
between pages after that, through the menu, footer or buttons, is a **client-side route change without a
full reload** (the URL and title update, GTM does not reload). For GA4 page views, configure the Google tag
in GTM to also fire on a **History Change** trigger (or enable enhanced measurement's "page changes based on
browser history events"), then test in GTM Preview and GA4 DebugView.

**Cookie consent (Google Consent Mode v2): installed.**
- In `index.html`, a small script runs *before* the GTM snippet. It sets `ad_storage`, `ad_user_data`,
  `ad_personalization` and `analytics_storage` to `denied` (`wait_for_update: 500`). If the visitor
  accepted on an earlier visit, it sends `granted` straight away.
- A small cookie note (`src/components/ui/CookieConsent.jsx`) appears bottom left once per visit, after
  the loader. It offers Accept, Decline and a Privacy policy link.
  - It hides by itself after about 9 seconds, pausing while hovered or focused, and never blocks the page.
  - If the visitor makes no choice, storage stays denied.
  - "Cookie settings" in the footer opens it again.
- On a choice, `src/lib/consent.js` does three things:
  - saves `kyc-consent` (`granted`/`denied`) in localStorage;
  - sends `gtag('consent','update',…)`;
  - pushes `{ event: 'cookie_consent_update', cookie_consent }`.
- **In GTM:** keep Google tags on their built-in consent checks. Then GA4 sends cookieless pings while
  storage is denied and full measurement after Accept. Any non-Google tag should require
  `analytics_storage` or `ad_storage` (Additional consent checks), or fire on the `cookie_consent_update`
  event. Confirm in GTM Preview → Consent tab.

**After deployment:** check with Google Tag Assistant that `GTM-M6J9XXNB` is detected once on the homepage
and on representative inner pages.

## 11. Known open items

| Item | Reason | Proposed resolution |
|---|---|---|
| Host name | The handoff documents use `kycreatives.com`; this project uses `www.kycreatives.com`, as decided by the business. | Keep www everywhere (done). Keep the bare domain attached in Vercel without a dashboard redirect. |
| GA4 page views | GTM is installed; GA4 is configured inside GTM by the site owner. | Set the Google tag with a History Change trigger for in-app page changes; test in GTM Preview and GA4 DebugView. |
| PageSpeed results | Need the live deployment. | Run PageSpeed Insights after deploying and record the results here. |
| Search Console | Needs the live site and account access. | Submit the sitemap; URL-inspect the priority pages. |
| Rich results validation | Needs the live URLs. | Run Rich Results Test and validator.schema.org on each page type. |
| Marketing, Design & Graphics | Hidden from the site for now. | Kept live but `noindex`; re-enable when promoted again. |
| Old blog | No blog on the new site. | Old posts return 404. If a blog is added later, redirect the posts with matching topics to it. |
