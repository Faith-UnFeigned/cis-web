import { LegalPage, type LegalSection } from "../../Components/LegalPage/LegalPage";
import { LinkCard } from "../../Components/LinkCard/LinkCard";
import { CONTACT_EMAIL } from "../../data/links";
import { PAGES } from "../../data/pageMeta";

const INTRODUCTION = (
  <>
    <p>
      This policy applies to the Christ In Song website and our apps, including the iOS, Android,
      macOS, and Apple TV (tvOS) versions. Christ In Song is provided by Tinashe Mzondiwa at no cost
      and is intended to be used as provided.
    </p>
    <p>
      This policy explains what information may be handled when you use Christ In Song, how it is
      used, and the choices available to you. We do not require you to create an account to use the
      Apple TV app.
    </p>
  </>
);

const SECTIONS: LegalSection[] = [
  {
    id: "apple-tv-tvos",
    title: "Apple TV (tvOS)",
    content: (
      <>
        <p>
          The Apple TV app stores app preferences, recently viewed hymns, pinned hymnals, and saved
          collections locally on your Apple TV. The app does not send this local information to Christ In
          Song servers or sync it to an account.
        </p>
        <p>
          The tvOS version does not send its analytics events to Firebase Analytics. When you choose to
          play a tune, the app may download a sound-font file from GitHub at raw.githubusercontent.com.
          GitHub may receive standard connection information, such as your IP address and the requested
          file, as part of serving that download. See the{" "}
          <a
            href="https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub Privacy Statement
          </a>
          .
        </p>
      </>
    ),
  },
  {
    id: "information-and-app-diagnostics",
    title: "Information and app diagnostics",
    content: (
      <>
        <p>
          App features and data handling vary by platform. The Apple TV app does not ask you to provide a
          name, email address, or other account information. On platforms where analytics or crash
          reporting services are integrated, those services may process usage events and diagnostic
          information to help us understand app use and investigate errors. This information may include
          app and operating system versions, device information, event details, crash reports, and the
          time of an event.
        </p>
        <p>
          Some versions of Christ In Song use third-party services such as Google Analytics for Firebase,
          Firebase Crashlytics, or Google Play Services. Their use depends on the platform and the
          services included in that app version. These providers handle information under their own
          privacy policies:
        </p>
        <LinkCard
          links={[
            {
              label: "Google Privacy Policy (including Google Play Services)",
              href: "https://www.google.com/policies/privacy/",
            },
            {
              label: "Google Analytics for Firebase Privacy Information",
              href: "https://firebase.google.com/policies/analytics",
            },
            {
              label: "Firebase Privacy and Security",
              href: "https://firebase.google.com/support/privacy/",
            },
          ]}
        />
      </>
    ),
  },
  {
    id: "website-storage-and-cookies",
    title: "Website storage and cookies",
    content: (
      <p>
        The website stores preferences such as your selected hymnal and color mode in your browser’s
        local storage. The website does not use cookies explicitly. Third-party resources used by the
        website, such as Google Fonts, may receive standard connection information when your browser
        requests them.
      </p>
    ),
  },
  {
    id: "support-payments",
    title: "Support payments",
    content: (
      <>
        <p>
          If you choose to support Christ In Song, your payment is processed by Stripe on a page that
          Stripe hosts. Stripe collects the details needed to complete it, such as your name, email
          address and payment information. We do not receive or store your full card number. We can see
          your name, email address and contribution history in our Stripe account, and we use them only
          to manage your support, send receipts and keep our financial records.
        </p>
        <p>
          Stripe handles information under its own{" "}
          <a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer">
            Privacy Policy
          </a>
          . To update or cancel monthly support, use “Manage my support” on the Support page.
        </p>
      </>
    ),
  },
  {
    id: "service-providers-and-external-links",
    title: "Service providers and external links",
    content: (
      <p>
        We use third-party providers when needed to deliver or support parts of the service, such as
        analytics, crash diagnostics, and file downloads. These providers may process information needed
        to perform their services and are governed by their own privacy policies. Christ In Song may
        also link to external websites; we do not control their content or privacy practices, so please
        review their policies before using them.
      </p>
    ),
  },
  {
    id: "security-and-data-retention",
    title: "Security and data retention",
    content: (
      <p>
        We use reasonable measures to protect information handled by the service. No method of internet
        transmission or electronic storage is completely secure. Information saved locally by the Apple
        TV app remains on that device unless you remove it by clearing the app’s data or uninstalling
        the app. Third-party providers retain information under their own policies.
      </p>
    ),
  },
  {
    id: "childrens-privacy",
    title: "Children’s privacy",
    content: (
      <p>
        We do not knowingly collect personal information directly from children. If you believe a child
        has provided personal information to us, contact us so we can review and address the request.
      </p>
    ),
  },
  {
    id: "changes-to-this-policy",
    title: "Changes to this policy",
    content: (
      <>
        <p>
          We may update this policy as our services or data practices change. We will post the updated
          policy on this page and revise the effective date.
        </p>
        <p>
          This policy is effective as of December 28, 2026.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    content: (
      <p>
        If you have questions or requests about this policy, email us at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    ),
  },
];

export default function PrivacyPolicy() {
  return (
    <LegalPage
      page={PAGES.privacyPolicy}
      effectiveDate="December 28, 2026"
      introduction={INTRODUCTION}
      sections={SECTIONS}
      showContents
    />
  );
}
