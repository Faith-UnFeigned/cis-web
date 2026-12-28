import styles from "./ThankYou.module.scss";
import type { Frequency } from "../../../api/supportApi";
import { Button } from "../../../Components/Button/Button";
import { DotArt } from "../../../Components/DotArt/DotArt";
import { Container } from "../../../Components/PageLayout/PageLayout";
import { Quiet } from "../../../Components/Quiet/Quiet";
import { formatAmount } from "../SupportCard/giving";

/** Where Stripe sends people after they gave. */
export function ThankYou({ frequency, amount }: { frequency: Frequency; amount: number | null }) {
  const isMonthly = frequency === "monthly";
  const money = amount === null ? "" : formatAmount(amount);

  return (
    <main>
      <Container className={styles.message}>
        <h1>
          Thank you. <Quiet block>The singing goes on.</Quiet>
        </h1>
        <p>
          {isMonthly
            ? `You’re now a monthly partner of Christ in Song${money && `, giving ${money} a month`}.`
            : `Your contribution${money && ` of ${money}`} helps keep Christ in Song free.`}{" "}
          Your receipt is on its way by email.
        </p>
        <div className={styles.actions}>
          <Button to="/#hymnals">Open hymnal</Button>
          <Button to="/support" variant="soft">
            Back to Support
          </Button>
        </div>
      </Container>
      <DotArt name="waves" className={styles.waves} />
    </main>
  );
}
