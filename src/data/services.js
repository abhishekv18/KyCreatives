// Service content. Offerings are drawn from what kycreatives.com lists today
// (service menus, enquiry form options and the web portfolio page) and from the
// brand positioning. Anything that depends on a project's platform or scope is
// marked `scoped: true` so the page can say so plainly instead of promising it.

// Every service KY Creatives offers. Marketing and Design & Graphics are not
// promoted across the site for now: they stay in the footer, keep their
// pages, and are delivered with BrandGap.
export const allServices = [
  {
    slug: "web-apps-websites",
    path: "/services/website-development",
    name: "Website Development",
    navLabel: "Website",
    short: "Company websites that are fast, clear and easy to update.",
    index: "Business websites, landing pages and content-managed sites, designed and engineered by the same team.",
    accent: "dusk",
    meta: {
      title: "Website development for businesses",
      fullTitle: "Website Development Company | Business Websites & Web Design | KY Creatives",
      description:
        "KY Creatives designs and develops fast, responsive business websites, landing pages and CMS websites, with clear messaging, integrations and SEO foundations.",
      ogTitle: "Website Development Services | KY Creatives",
      ogDescription:
        "Professional business websites, landing pages and CMS websites designed to explain your business clearly and turn visitors into enquiries.",
      ogImage: "/og/kycreatives-website-development.jpg",
      ogImageAlt: "KY Creatives website development: business websites, landing pages and CMS websites",
    },
    hero: {
      lines: ["A website that explains", "your business clearly."],
      lead: "KY Creatives designs and develops professional business websites, landing pages and content-managed websites that make your business easy to understand and act on. We combine clear messaging, thoughtful design and reliable development to help turn visitors into enquiries and customers.",
    },
    offerings: [
      {
        title: "Business websites",
        body: "Company websites that explain what you do in plain language, build trust and guide visitors to the next step.",
      },
      {
        title: "Landing pages",
        body: "Focused pages for a campaign, product or audience, designed to connect your marketing traffic with a clear action.",
      },
      {
        title: "Content-managed websites",
        body: "WordPress or another suitable CMS setup that lets your team publish and update pages, news and case studies without relying on a developer for routine edits.",
      },
      {
        title: "Website redesign",
        body: "A clearer structure, updated visual design and improved page experience, with relevant URL redirects planned to preserve existing search visibility.",
      },
      {
        title: "Responsive build",
        body: "Layouts designed and tested for mobile phones, tablets and desktop screens, with accessible navigation and usable controls.",
      },
      {
        title: "SEO foundations and analytics",
        body: "Clear page structure, metadata, XML sitemap and analytics setup, with technical SEO foundations included in the build.",
      },
      {
        title: "Integrations",
        body: "Forms, CRM, email, booking and other business tools connected to the website. Integration scope is confirmed for each project.",
        scoped: true,
      },
    ],
    deliverables: [
      "Sitemap and page structure",
      "Interface design for desktop and mobile",
      "Front-end and back-end build on an agreed technology stack",
      "Content entry, SEO basics and analytics setup",
      "Documentation and a handover call",
    ],
    faqs: [
      {
        q: "Which technologies do you use?",
        a: "Our recent work includes WordPress, Shopify, PHP, Node.js and custom front ends. We choose the technology based on your website requirements, content needs, integrations, performance goals and plans for future updates. We explain the recommended stack before development begins.",
      },
      {
        q: "Can we update the content ourselves?",
        a: "Yes. Where the project includes a content management system, we set up editable page content and provide a handover so your team can manage routine updates such as text, images, blog posts and other agreed content. The exact editing access depends on the platform and project scope.",
      },
      {
        q: "Do you work with clients in other countries?",
        a: "Yes. We work with businesses in India and internationally. Project communication, meetings and delivery are handled remotely, with the scope, timeline and payment terms agreed before work begins.",
      },
    ],
    cta: "Tell us what the website needs to do.",
    related: ["property-box", "pinkdinosaur", "brandgap", "abhinaybuilders"],
  },
  {
    slug: "d2c",
    path: "/services/ecommerce-development",
    name: "E-commerce Development",
    navLabel: "E-commerce",
    short: "Online stores your customers love to shop.",
    index:
      "Shopify and custom online stores for D2C brands, B2B and wholesale buyers and multi-vendor marketplaces, built to sell and easy to run.",
    accent: "flame",
    meta: {
      title: "E-commerce development: Shopify and custom online stores",
      fullTitle: "E-commerce Website Development Company | KY Creatives",
      description:
        "Build a better online store with KY Creatives. Shopify and custom e-commerce development, store redesigns, payment integrations and order automation.",
      ogTitle: "E-commerce Development | KY Creatives",
      ogDescription: "E-commerce stores designed and developed around your products, customers, operations and growth goals.",
      ogImage: "/og/kycreatives-ecommerce-development.jpg",
      ogImageAlt: "KY Creatives e-commerce development: online stores built for D2C, B2B and wholesale brands",
    },
    hero: {
      lines: ["Build an online store", "your customers love to shop."],
      lead: "We design and develop Shopify and custom e-commerce stores for D2C brands, B2B businesses and wholesale teams. From product pages and checkout to payments, shipping and order workflows, we build shopping experiences around the way your business sells.",
    },
    offerings: [
      {
        title: "Shopify development",
        body: "Theme customisation or a fully custom Shopify theme, set up around how your catalogue and team actually work.",
      },
      {
        title: "Custom e-commerce development",
        body: "Custom stores for D2C brands, B2B and wholesale ordering, and multi-vendor marketplaces, when a platform theme is not enough.",
      },
      {
        title: "Store redesign and migration",
        body: "A redesign of your current store, or a move to a new platform with products, customers, orders and SEO carried across.",
      },
      {
        title: "Checkout and payment integrations",
        body: "Payment gateways, wallets and a shorter path from cart to order placed, within what your platform allows.",
        scoped: true,
      },
      {
        title: "Shipping and order automation",
        body: "Courier and shipping integrations, order status updates and the routine steps your team should not do by hand.",
        scoped: true,
      },
      {
        title: "Performance and conversion optimisation",
        body: "Faster pages, clearer product detail and fewer steps to buy, measured against your store's own numbers.",
      },
    ],
    deliverables: [
      "Store design for home, collection, product, cart and content pages",
      "Shopify or custom build, connected to your products, payments and the integrations scoped for your store",
      "Mobile and desktop testing on real devices",
      "Launch checklist: redirects, metadata, analytics, payment test orders and any agreed data migration",
      "Handover session so your team can run the store day to day",
    ],
    faqs: [
      {
        q: "Do you only work with Shopify?",
        a: "No. We build on Shopify, WordPress and custom code. We recommend a platform once we understand your catalogue, team and budget.",
      },
      {
        q: "Do you build B2B and wholesale stores?",
        a: "Yes. We build trade ordering with customer-specific pricing and minimum quantities, and multi-vendor marketplaces, scoped to your model.",
      },
      {
        q: "Can you redesign or migrate our existing store?",
        a: "Yes. We review what you have, tell you what to keep and what to rebuild, and carry products, customers, orders and SEO across.",
      },
      {
        q: "Will you look after the store after launch?",
        a: "Yes. We offer maintenance for updates, backups, security and fixes, and can keep improving the store with you each month.",
      },
    ],
    cta: "Tell us what you sell and who buys it.",
    related: ["thedecorshed", "ramysprofessional", "vibhadesigns", "thelabelbysiya", "rugsandroses", "dudle", "petsway", "notahoax"],
  },
  {
    slug: "mobile-apps",
    path: "/services/mobile-app-development",
    name: "Mobile App Development",
    navLabel: "Mobile App",
    short: "iOS and Android apps people use every day.",
    index: "iOS, Android and cross-platform apps, from product design to app-store release, with design and engineering in one team.",
    accent: "aqua",
    meta: {
      title: "Mobile app development for iOS and Android",
      fullTitle: "Mobile App Development Company | iOS & Android Apps | KY Creatives",
      description:
        "KY Creatives builds iOS and Android mobile apps, from UI/UX and backend development to integrations, testing and app-store launch. Discuss your app idea.",
      ogTitle: "Mobile App Development | KY Creatives",
      ogDescription:
        "Plan, design and build iOS and Android apps with product design, backend integrations, testing and launch support.",
      ogImage: "/og/kycreatives-mobile-app-development.jpg",
      ogImageAlt: "KY Creatives mobile app development: iOS and Android apps from idea to app store",
    },
    hero: {
      lines: ["From your idea to an app", "people use every day."],
      lead: "KY Creatives designs and develops iOS and Android mobile apps for businesses, startups and growing brands. From product strategy and UI/UX to development, integrations and app-store launch, we turn your idea into an app built around the people who use it.",
    },
    offerings: [
      {
        title: "iOS development",
        body: "iPhone and iPad applications designed for Apple's platform, with attention to performance, usability and App Store requirements.",
      },
      {
        title: "Android development",
        body: "Android applications built for a wide range of devices, with testing across relevant screen sizes and OS versions.",
      },
      {
        title: "Cross-platform applications",
        body: "One shared codebase for iOS and Android where it suits the product, budget and delivery plan. We explain the platform trade-offs before development.",
      },
      {
        title: "UI/UX and product design",
        body: "User journeys, wireframes and interface design for clear navigation and consistent screen states.",
      },
      {
        title: "Backend and API integrations",
        body: "Backend systems, admin tools and API integrations connected to the services and workflows your app needs.",
        scoped: true,
      },
      {
        title: "Authentication and payment systems",
        body: "Secure sign-in options, OTP or social login, and in-app or payment-gateway integrations where supported.",
        scoped: true,
      },
      {
        title: "Testing and app-store deployment",
        body: "Installable test builds, device testing, store listing preparation and release support for the relevant app stores.",
      },
      {
        title: "Maintenance and feature improvements",
        body: "Post-launch fixes, compatibility updates and planned feature improvements as the product evolves.",
      },
    ],
    deliverables: [
      "Product scope and feature priorities",
      "User flows and interface design",
      "App build, with test builds you can install along the way",
      "App-store listing preparation and release support",
      "Post-launch fixes and an improvement plan",
    ],
    faqs: [
      {
        q: "Native or cross-platform?",
        a: "It depends on the app’s features, budget, timeline and long-term plans. We review your requirements and recommend native iOS and Android apps or a cross-platform build, explaining the trade-offs before development begins.",
      },
      {
        q: "Can you build the back end as well?",
        a: "Yes. We can develop the backend, APIs, database structure and admin tools required by the app, and integrate relevant third-party services. The exact scope is defined after reviewing your requirements.",
      },
      {
        q: "Do you help with app-store submission?",
        a: "Yes. We support app-store listing preparation, test builds and the release process for the relevant stores. Store approval is subject to Apple’s and Google’s review policies and decisions.",
      },
    ],
    cta: "Tell us who the app is for and what it should do.",
    related: [],
  },
  {
    slug: "portals",
    path: "/services/custom-software-development",
    name: "Custom Software Development",
    navLabel: "Custom Software",
    short: "Software built around the way your business works.",
    index:
      "Custom business applications, CRM and ERP systems, SaaS products, portals and workflow automation, built around your process.",
    accent: "dusk",
    meta: {
      title: "Custom software development: business apps, CRM, ERP and SaaS",
      fullTitle: "Custom Software Development Company | KY Creatives",
      description:
        "KY Creatives builds custom business software, web applications, CRM and ERP systems, portals and workflow automation tailored to your operations.",
      ogTitle: "Custom Software Development | KY Creatives",
      ogDescription:
        "Custom business software, portals, CRM, ERP and workflow automation designed around the way your organisation works.",
      ogImage: "/og/kycreatives-custom-software-development.jpg",
      ogImageAlt: "KY Creatives custom software development: business software, portals, CRM, ERP and workflow automation",
    },
    hero: {
      lines: ["Software built around your business,", "not the other way around."],
      lead: "KY Creatives designs and develops custom business software, web applications and digital platforms around the way your organisation works. From internal management systems and customer portals to CRM, ERP and workflow automation, we build tools that bring your processes, people and data together.",
    },
    offerings: [
      {
        title: "Custom business applications",
        body: "Web applications built around the processes your team runs every day, from booking and quoting to approvals.",
      },
      {
        title: "CRM and ERP systems",
        body: "Sales pipelines, customer records, inventory, purchasing and reporting in one system shaped around your business.",
      },
      {
        title: "SaaS product development",
        body: "Subscription-based software with user onboarding, accounts, billing and the everyday tools customers return to.",
      },
      {
        title: "Customer, vendor and employee portals",
        body: "A secure workspace where each user sees the orders, documents, requests and updates relevant to their role.",
      },
      {
        title: "Internal management systems",
        body: "Admin dashboards and back-office tools that bring operational work out of disconnected spreadsheets and email threads.",
      },
      {
        title: "Workflow automation",
        body: "Routine steps such as notifications, approvals and data entry handled by the system instead of manually.",
      },
      {
        title: "API and third-party integrations",
        body: "Connections to payment, accounting, messaging and other tools your business already uses. Scope and provider access are confirmed for each project.",
        scoped: true,
      },
      {
        title: "Cloud deployment and maintenance",
        body: "Deployment, backups, monitoring and updates on agreed cloud infrastructure, with responsibilities defined before launch.",
      },
    ],
    deliverables: [
      "Map of roles, permissions and the tasks each role performs",
      "Data model and the screens for each role",
      "Build, with staged access for your team to test",
      "Data import from your current sheets or system",
      "Training material and a handover session",
    ],
    faqs: [
      {
        q: "Can the software connect to the tools we already use?",
        a: "Often, yes. We review the tools your business already uses during discovery and confirm which integrations are technically available and appropriate before development starts. Integration scope depends on the provider, API access and project requirements.",
      },
      {
        q: "How do you handle sensitive data?",
        a: "We define access permissions and data-handling requirements around the people and processes that use the system. Security controls, hosting, backups and any compliance requirements are agreed during discovery and documented in the project scope.",
      },
      {
        q: "Can we start small?",
        a: "Yes. We can prioritise the most important workflow or user group for an initial release, then plan additional features and integrations in later phases. The first phase is agreed around your business priorities and budget.",
      },
    ],
    cta: "Tell us which process you want to move out of spreadsheets.",
    related: [],
  },
  {
    slug: "marketing",
    path: "/services/marketing",
    name: "Marketing",
    navLabel: "Marketing",
    short: "Search, social and paid campaigns, planned around your sales.",
    index:
      "SEO, social media, paid advertising, content and lead generation, measured against the numbers your business cares about.",
    accent: "flame",
    meta: {
      title: "Digital marketing: SEO, social media and paid advertising",
      description:
        "KY Creatives plans and runs digital marketing: SEO, local search, social media, Google and Meta advertising, content, email, SMS and lead generation.",
    },
    hero: {
      lines: ["Marketing you can", "read in the numbers."],
      lead: "We plan, run and report on campaigns across search, social and paid media, and we connect them to the website so you can see what each one brings in.",
    },
    offerings: [
      {
        title: "Search engine optimisation",
        body: "Technical fixes, page structure and content that help search engines understand your site, plus local SEO for Google Maps.",
      },
      {
        title: "Social media marketing",
        body: "A content calendar, designed posts and community management for the platforms your customers actually use.",
      },
      {
        title: "Paid advertising",
        body: "Google Ads, Meta and YouTube campaigns with clear budgets, tracked conversions and regular adjustments.",
      },
      {
        title: "Content marketing",
        body: "Articles, product copy and email content written in plain language for the people you want to reach.",
      },
      {
        title: "Lead generation",
        body: "Landing pages, forms and lead capture tied to a CRM, so every enquiry is recorded and followed up.",
      },
      {
        title: "Campaign planning and management",
        body: "One plan across channels, with email and SMS where they fit, and a monthly report in plain words.",
      },
    ],
    deliverables: [
      "Audit of your current channels, site and tracking",
      "Channel plan with budgets and goals for each",
      "Creative and copy for each campaign",
      "Tracking and conversion setup",
      "Monthly report and next-month plan",
    ],
    faqs: [
      {
        q: "Can you guarantee rankings or a number of leads?",
        a: "No. Results depend on your market, offer, budget and site. We set realistic goals together, track them openly and adjust when something is not working.",
      },
      {
        q: "Who owns the ad accounts?",
        a: "We recommend the accounts are created in your business name with us given access, so your data stays with you.",
      },
      {
        q: "Do you also fix the website?",
        a: "Yes. Because we build websites too, we can fix the landing pages and tracking that campaigns depend on.",
      },
    ],
    cta: "Tell us where your customers come from today.",
    related: [],
  },
  {
    slug: "design-graphics",
    path: "/services/design-graphics",
    name: "Design & Graphics",
    navLabel: "Design & Graphics",
    short: "Brand identity, interface design and creative for every channel.",
    index:
      "Brand identity, UI/UX, logos, social creatives, print material and video, designed as one consistent system.",
    accent: "aqua",
    meta: {
      title: "Brand identity, UI/UX and graphic design",
      description:
        "KY Creatives designs brand identities, logos, UI/UX, social media creatives, brochures, banners and campaign assets that work together as one system.",
    },
    hero: {
      lines: ["A brand that looks", "like itself everywhere."],
      lead: "We design identities, interfaces and everyday creative as one system, so your website, social posts, print and packaging feel like the same company.",
    },
    offerings: [
      {
        title: "UI/UX design",
        body: "Research, user flows, wireframes and interface design for websites, web apps and mobile apps.",
      },
      {
        title: "Brand identity",
        body: "Logo, colour, type, imagery and tone of voice, written down in guidelines your team can follow.",
      },
      {
        title: "Logo design",
        body: "A mark built to work at favicon size and on a building, in colour and in one colour.",
      },
      {
        title: "Graphic design",
        body: "Brochures, flyers, posters, business cards and website banners in your brand system.",
      },
      {
        title: "Social media creatives",
        body: "Post and story templates, campaign sets and ad creative sized for each platform.",
      },
      {
        title: "Campaign assets and video",
        body: "Promotional, corporate, testimonial and training videos, plus the creative a digital campaign needs.",
      },
    ],
    deliverables: [
      "Moodboards and design directions to choose from",
      "Final artwork in every format you need",
      "Brand guidelines or a design system file",
      "Editable templates for repeat work",
      "Print-ready and web-ready exports",
    ],
    faqs: [
      {
        q: "Can you refresh our brand without starting over?",
        a: "Yes. We often keep what people already recognise and fix the parts that are inconsistent or hard to use.",
      },
      {
        q: "Do we get the source files?",
        a: "We agree the file handover at the start of the project, so you know exactly what you will receive.",
      },
      {
        q: "Can you design for print as well as screens?",
        a: "Yes. We prepare print-ready files and can advise on paper and finishes with your printer.",
      },
    ],
    cta: "Tell us about your brand and where it needs to show up.",
    related: [],
  },
];

export const HIDDEN_SERVICES = ["marketing", "design-graphics"];

// The services promoted in menus, lists and forms
const ORDER = ["d2c", "mobile-apps", "portals", "web-apps-websites"];
export const services = allServices
  .filter((s) => !HIDDEN_SERVICES.includes(s.slug))
  .sort((a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug));

export const serviceBySlug = Object.fromEntries(allServices.map((s) => [s.slug, s]));

// The five stages every project moves through.
export const process = [
  {
    title: "Understand the business",
    body: "We start with your customers, your numbers and your constraints. Not a template.",
  },
  {
    title: "Define the direction",
    body: "Scope, priorities, structure and visual direction, agreed in writing before design begins.",
  },
  {
    title: "Design and build",
    body: "Designers and engineers work side by side, sharing progress you can click through as it takes shape.",
  },
  {
    title: "Test and launch",
    body: "Checks on real devices, speed and accessibility reviews, then a planned launch.",
  },
  {
    title: "Improve over time",
    body: "After launch we watch how people use it, fix what slows them down and keep the product current.",
  },
];
