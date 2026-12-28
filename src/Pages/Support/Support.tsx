import type { ReactNode } from "react";
import { IconChevronDown, IconCloud, IconCode, IconDeviceMobile } from "@tabler/icons-react";
import { useSearchParams } from "react-router-dom";

import styles from "./Support.module.scss";
import { isStripeReady } from "../../api/supportApi";
import { Container, PageLayout } from "../../Components/PageLayout/PageLayout";
import { Quiet } from "../../Components/Quiet/Quiet";
import { SiteHeader } from "../../Components/SiteHeader/SiteHeader";
import { CONTACT_EMAIL, MANAGE_SUPPORT_URL } from "../../data/links";
import { PAGES } from "../../data/pageMeta";
import { usePageMeta } from "../../utils/usePageMeta";
import { SupportCard } from "./SupportCard/SupportCard";
import { ThankYou } from "./ThankYou/ThankYou";

const COSTS = [
  {
    title: "Development",
    text: "The work of building and improving the apps, on phones, on TVs and on the web.",
    Icon: IconCode,
  },
  {
    title: "Apple developer account",
    text: "The membership Apple requires to keep Christ in Song on the App Store.",
    Icon: IconDeviceMobile,
  },
  {
    title: "Hosting and tools",
    text: "Website hosting, and other fees such as GitHub subscriptions.",
    Icon: IconCloud,
  },
];

const QUESTIONS: { question: string; answer: ReactNode; startsOpen?: boolean }[] = [
  {
    question: "Do I have to give to use Christ in Song?",
    answer: "No. Giving is not required for any feature. Everything is available for free, and always will be.",
    startsOpen: true,
  },
  ...(isStripeReady
    ? [
        {
          question: "How do I change or stop my monthly support?",
          answer: (
            <>
              Choose <a href={MANAGE_SUPPORT_URL}>Manage my support</a> and enter your email. You can update your card
              or stop at any time. To give a different amount, stop and start again with the new one.
            </>
          ),
        },
      ]
    : []),
  {
    question: "Is it safe to give here?",
    answer: `Yes. You pay on ${isStripeReady ? "Stripe" : "PayPal"}’s own secure page, so your card details never reach Christ in Song.`,
  },
  {
    question: "Are contributions tax deductible?",
    // PayPal pays Tinashe's own account.
    answer: isStripeReady
      ? "No. Contributions go to Faith Unfeigned, which is a corporation and not a registered charity."
      : "No. Christ in Song is made by Faith Unfeigned, which is a corporation and not a registered charity.",
    startsOpen: true,
  },
  {
    question: "Can I help without giving money?",
    answer: (
      <>
        Yes. Volunteers contribute hymnals, transcribe lyrics and proofread hymns. Write to{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </>
    ),
  },
];

export default function SupportPage() {
  usePageMeta(PAGES.support);

  const [searchParams] = useSearchParams();
  const thanks = searchParams.get("thanks");
  if (thanks === "monthly" || thanks === "once") {
    const cents = Number(searchParams.get("amount"));
    return (
      <PageLayout header={<SiteHeader quietAction />}>
        <ThankYou frequency={thanks} amount={Number.isInteger(cents) && cents > 0 ? cents / 100 : null} />
      </PageLayout>
    );
  }

  return (
    <PageLayout header={<SiteHeader quietAction />}>
      <main>
        <section className={styles.hero}>
          <Container className={styles.heroContents}>
            <div className={styles.intro}>
              <h1>
                Keep the hymns free <Quiet>for everyone who sings.</Quiet>
              </h1>
              <p>
                Christ in Song puts 27 hymnals in people’s hands, on their phones, their TVs and the web. Every
                feature is free, and always will be. Your support keeps that work going.
              </p>
            </div>
            <SupportCard />
          </Container>
        </section>

        <Container as="section">
          <p className={styles.reach}>
            27 hymnals. More than 10,000 hymns.{" "}
            <Quiet>Over a million downloads on Google Play, and not one hymn behind a paywall.</Quiet>
          </p>
        </Container>

        <Container as="section" className={styles.section}>
          <h2>What your support covers</h2>
          <div className={styles.costs}>
            {COSTS.map(({ title, text, Icon }) => (
              <div key={title}>
                <Icon size={28} stroke={1.8} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </Container>

        <Container as="section" className={styles.section}>
          <figure className={styles.story}>
            <blockquote>
              “Christ in Song began with a simple wish: to have the hymns of my own languages, Shona and Ndebele, in
              digital form. Years later, it has grown to 27 languages, thanks to contributors around the world who
              share and proofread the lyrics.{" "}
              <Quiet>
                Your support helps me keep building the apps, so more people can sing in the language closest to
                their heart.”
              </Quiet>
            </blockquote>
            <figcaption>Tinashe Mzondiwa</figcaption>
          </figure>
        </Container>

        <Container as="section" className={`${styles.section} ${styles.questions}`}>
          <h2>Good to know</h2>
          <div>
            {QUESTIONS.map(({ question, answer, startsOpen }) => (
              <details key={question} open={startsOpen}>
                <summary>
                  {question}
                  <IconChevronDown size={20} stroke={1.8} aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </main>
    </PageLayout>
  );
}
