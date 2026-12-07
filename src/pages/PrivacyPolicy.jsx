import { usePageMeta } from "../hooks/usePageMeta";
import LegalLayout from "../components/ui/LegalLayout";
import { company } from "../data/site";

/*
  Based on the Privacy Policy published on kycreatives.com, reorganised for
  readability and brought in line with what this website actually does:
  forms send through Web3Forms (with a copy to the team's Google Sheet), and
  Google Tag Manager loads with Consent Mode defaults set to denied, so
  analytics and advertising cookies are used only after the visitor accepts.
*/
const sections = [
  {
    id: "introduction",
    title: "Introduction",
    body: (
      <>
        <p>
          This Privacy Policy describes our policies and procedures on the collection, use and disclosure of your
          information when you use this website, and tells you about your privacy rights and how the law protects you.
        </p>
        <p>
          KYCreatives is responsible for the personal data described here. We use it to answer your enquiries, provide
          our services and improve the website. We collect only what we need for those purposes.
        </p>
      </>
    ),
  },
  {
    id: "definitions",
    title: "Interpretation and definitions",
    body: (
      <>
        <p>Key terms used in this policy have the meanings below.</p>
        <dl className="legal__dl">
          <dt>Company</dt>
          <dd>
            KYCreatives (also &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;), 16-212, 58 D, Radha Nagar,
            Krishna Nagar, Mathura, Uttar Pradesh, India.
          </dd>
          <dt>Cookies</dt>
          <dd>Small files placed on your device by a website, containing details of your browsing on that website.</dd>
          <dt>Country</dt>
          <dd>India.</dd>
          <dt>Device</dt>
          <dd>Any device that can access the website, such as a computer, mobile phone or tablet.</dd>
          <dt>Personal data</dt>
          <dd>Any information that relates to an identified or identifiable individual.</dd>
          <dt>Service provider</dt>
          <dd>
            Any person or company that processes data on our behalf, to provide, operate or analyse the website for us.
          </dd>
          <dt>Usage data</dt>
          <dd>Data collected automatically when the website is used, such as the duration of a page visit.</dd>
          <dt>Website</dt>
          <dd>KYCreatives, accessible from https://www.kycreatives.com/</dd>
          <dt>You</dt>
          <dd>The individual using the website, or the company or legal entity on whose behalf they use it.</dd>
        </dl>
      </>
    ),
  },
  {
    id: "data-we-collect",
    title: "Data we collect",
    body: (
      <>
        <h3 className="legal__h3">Information you give us</h3>
        <p>
          When you send an enquiry, request a consultation or apply to our partner program, we collect what you enter in
          the form: usually your name, email address and phone number, and any details you add about your business,
          project, budget or timeline. We also note the page the form was sent from.
        </p>
        <p>
          If you contact us by email, phone or WhatsApp instead, we receive the details you choose to share in that
          message or call.
        </p>
        <h3 className="legal__h3">Usage data</h3>
        <p>
          If you accept cookies, Google tags record how the website is used: for example the pages you visit, how long
          you stay, the type of device and browser, your approximate location and how you arrived. We also record when a
          form is sent or a phone, email or WhatsApp link is used, without the content of your message.
        </p>
        <p>
          If you decline or have not chosen yet, analytics and advertising cookies are not used. Google may still
          receive limited signals without cookies, such as that a page was viewed, which do not identify you.
        </p>
        <h3 className="legal__h3">Technical data</h3>
        <p>
          Like any website, our hosting provider receives technical information when your browser requests a page,
          such as your IP address, browser type and the time of the request. It is used to deliver the website and keep
          it secure.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and similar technologies",
    body: (
      <>
        <p>
          A short cookie notice appears when you first visit. The website sets no cookies of its own. Until you choose
          &ldquo;Accept&rdquo;, analytics and advertising cookies stay switched off (Google Consent Mode), and if you
          choose &ldquo;Decline&rdquo;, they stay off.
          You can change your choice at any time with &ldquo;Cookie settings&rdquo; in the footer.
        </p>
        <ul>
          <li>
            <strong>Your cookie choice</strong>: saved in your browser&rsquo;s local storage (not a cookie) so we do not
            ask again on every visit.
          </li>
          <li>
            <strong>Notice shown</strong>: a flag kept for the current visit only, so the cookie notice appears once per
            visit rather than on every page.
          </li>
          <li>
            <strong>Analytics and advertising cookies</strong> (only after you accept): set by Google Tag Manager and the
            Google tags it loads, to measure visits and the performance of our campaigns.
          </li>
        </ul>
        <p>
          You can also block or delete cookies in your browser settings. The website still works if you do.
        </p>
      </>
    ),
  },
  {
    id: "use-of-data",
    title: "How we use your personal data",
    body: (
      <>
        <p>We use personal data to:</p>
        <ul>
          <li>reply to your enquiry and discuss your project;</li>
          <li>prepare proposals and deliver the services you ask us for;</li>
          <li>contact you by email, phone or WhatsApp about your request or an ongoing project;</li>
          <li>review partner program applications;</li>
          <li>understand how the website is used and improve it, where you have accepted cookies;</li>
          <li>meet our legal obligations.</li>
        </ul>
        <p>We do not sell your personal data.</p>
      </>
    ),
  },
  {
    id: "service-providers",
    title: "Service providers",
    body: (
      <>
        <p>We use a small number of trusted services to run the website:</p>
        <ul>
          <li>
            <strong>Vercel</strong> hosts the website and delivers its pages.
          </li>
          <li>
            <strong>Web3Forms</strong> delivers each form submission to our inbox, {company.email}.
          </li>
          <li>
            <strong>Google</strong>: a copy of each submission is saved to a Google Sheet that only our team can access,
            and Google Tag Manager runs the analytics described above when you accept cookies.
          </li>
        </ul>
        <p>
          Links to WhatsApp, Google Maps and our social media pages open those services, which handle your data under
          their own privacy policies.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "Retention and transfer",
    body: (
      <>
        <p>
          We keep personal data only as long as needed for the purposes in this policy, and as needed to meet legal
          obligations, resolve disputes and enforce our agreements. Usage data is generally kept for a shorter period,
          unless it is needed for security or to improve the website, or we are legally required to keep it longer.
        </p>
        <p>
          Your information may be processed in places outside your state or country, where data protection laws may
          differ. We take reasonable steps to ensure your data is handled securely and in line with this policy.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>You can ask us to:</p>
        <ul>
          <li>tell you what personal data we hold about you and how we use it;</li>
          <li>correct or complete data that is inaccurate or out of date;</li>
          <li>delete your personal data;</li>
          <li>stop using your data where you previously gave consent, such as for analytics cookies.</li>
        </ul>
        <p>
          To make a request or raise a concern, contact us using the details below. We will reply as soon as we can. We
          may need to confirm your identity first, and we may keep some information where the law requires us to.
        </p>
      </>
    ),
  },
  {
    id: "disclosure",
    title: "Disclosure of your data",
    body: (
      <>
        <p>
          If we are involved in a merger, acquisition or asset sale, your personal data may be transferred, and we will
          give notice before it becomes subject to a different policy. We may also disclose personal data where required
          by law or by valid requests from public authorities, or in good faith to:
        </p>
        <ul>
          <li>comply with a legal obligation;</li>
          <li>protect and defend our rights or property;</li>
          <li>prevent or investigate possible wrongdoing in connection with the website;</li>
          <li>protect the personal safety of users or the public;</li>
          <li>protect against legal liability.</li>
        </ul>
      </>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: (
      <p>
        The security of your data matters to us, but no method of transmission over the internet or of electronic
        storage is completely secure. We use commercially acceptable means to protect your data but cannot guarantee
        its absolute security.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children's privacy",
    body: (
      <p>
        The website is meant for businesses and is not directed at children under 18. We do not knowingly collect
        personal data from children. If you believe a child has given us personal data, contact us and we will remove
        it.
      </p>
    ),
  },
  {
    id: "other-sites",
    title: "Links to other websites",
    body: (
      <p>
        The website links to sites we do not operate, including client websites in our portfolio. We are not
        responsible for their content or privacy practices, and recommend you read their policies.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy from time to time, for example when we add a new service to the website. The current
        version is always published on this page, with the date it was last updated at the top.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <p>
        Questions about this policy: email <a href={`mailto:${company.email}`}>{company.email}</a> or call{" "}
        <a href={company.phoneHref}>{company.phoneDisplay}</a>.
      </p>
    ),
  },
];

export default function PrivacyPolicy() {
  usePageMeta({
    title: "Privacy Policy",
    description: "How KYCreatives collects, uses and protects personal data when you use this website.",
  });
  return (
    <LegalLayout
      title="Privacy Policy"
      lines={["Privacy Policy"]}
      lead="How we collect, use and protect personal information when you use this website."
      updated="7 December 2026"
      sections={sections}
    />
  );
}
