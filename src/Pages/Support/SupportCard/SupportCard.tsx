import { useEffect, useId, useState } from "react";

import styles from "./SupportCard.module.scss";
import {
  AMOUNTS,
  cleanAmount,
  DEFAULT_AMOUNTS,
  formatAmount,
  getPayPalUrl,
  MAXIMUM_AMOUNT,
  MINIMUM_AMOUNT,
} from "./giving";
import { createCheckout, isStripeReady, wakeSupportService, type Frequency } from "../../../api/supportApi";
import { Button } from "../../../Components/Button/Button";
import { DotArt } from "../../../Components/DotArt/DotArt";
import { SegmentedControl } from "../../../Components/SegmentedControl/SegmentedControl";
import { MANAGE_SUPPORT_URL } from "../../../data/links";

/** Picks how often and how much, then continues to Stripe's payment page, or to PayPal without Stripe. */
export function SupportCard() {
  const [frequency, setFrequency] = useState<Frequency>(isStripeReady ? "monthly" : "once");
  const [pickedAmounts, setPickedAmounts] = useState(DEFAULT_AMOUNTS);
  const [ownAmount, setOwnAmount] = useState("");
  const [status, setStatus] = useState<"idle" | "opening" | "failed">("idle");
  const noteId = useId();

  const isOwn = ownAmount !== "";
  const amount = isOwn ? Number(ownAmount) || 0 : pickedAmounts[frequency];
  const isAllowed = amount >= MINIMUM_AMOUNT && amount <= MAXIMUM_AMOUNT;
  const isOpening = status === "opening";
  const isMonthly = frequency === "monthly";

  useEffect(() => {
    wakeSupportService();
    // Coming back from the payment page can restore this one as it was left.
    const onPageShow = (event: PageTransitionEvent) => event.persisted && setStatus("idle");
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  const give = async () => {
    setStatus("opening");
    try {
      window.location.assign(await createCheckout(amount, frequency));
    } catch (error) {
      console.error("Could not open the payment page:", error);
      setStatus("failed");
    }
  };

  const getNote = () => {
    if (amount > MAXIMUM_AMOUNT) return `Please enter ${formatAmount(MAXIMUM_AMOUNT)} or less.`;
    if (!isAllowed) return `Please enter ${formatAmount(MINIMUM_AMOUNT)} or more.`;
    if (isOpening) return "Opening Stripe’s secure page. This can take up to a minute.";
    if (status === "failed") {
      return (
        <>
          The payment page couldn’t be opened, and nothing was charged. Please try again
          {!isMonthly && (
            <>
              , or{" "}
              <a href={getPayPalUrl(amount)} target="_blank" rel="noopener noreferrer">
                give with PayPal
              </a>
            </>
          )}
          .
        </>
      );
    }
    return `You’ll pay on ${isStripeReady ? "Stripe" : "PayPal"}’s secure page. ${
      isMonthly ? "Stop any time." : "This is a single payment."
    }`;
  };

  const callToAction = `Give ${formatAmount(amount)} ${isMonthly ? "monthly" : "once"}`;

  return (
    <div className={styles.frame}>
      <DotArt name="frame" className={styles.dots} />
      <section className={styles.card} aria-label="Choose your support">
        <fieldset disabled={isOpening}>
          {isStripeReady && (
            <div className={styles.frequency}>
              <SegmentedControl
                label="How often"
                value={frequency}
                onChange={(next) => {
                  setFrequency(next);
                  setStatus("idle");
                }}
                options={[
                  { value: "monthly", label: "Monthly" },
                  { value: "once", label: "One time" },
                ]}
              />
            </div>
          )}
          <div className={styles.amounts} role="group" aria-label="Amount in US dollars">
            {AMOUNTS[frequency].map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={!isOwn && value === amount}
                onClick={() => {
                  setPickedAmounts({ ...pickedAmounts, [frequency]: value });
                  setOwnAmount("");
                }}
              >
                {formatAmount(value)}
              </button>
            ))}
          </div>
          <label className={styles.own} data-active={isOwn}>
            <span aria-hidden="true">$</span>
            <input
              type="text"
              inputMode="decimal"
              autoComplete="off"
              aria-label="Another amount in US dollars"
              aria-describedby={noteId}
              placeholder="Another amount"
              value={ownAmount}
              onChange={(event) => setOwnAmount(cleanAmount(event.target.value))}
            />
          </label>
        </fieldset>
        {!isAllowed ? (
          <Button className={styles.give} size="large" fullWidth disabled>
            Enter an amount
          </Button>
        ) : isStripeReady ? (
          <Button className={styles.give} size="large" fullWidth disabled={isOpening} onClick={give}>
            {isOpening ? "One moment…" : callToAction}
          </Button>
        ) : (
          <Button
            className={styles.give}
            size="large"
            fullWidth
            href={getPayPalUrl(amount)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {callToAction}
          </Button>
        )}
        <p id={noteId} className={styles.note} aria-live="polite">
          {getNote()}
        </p>
        {isStripeReady && (
          <p className={styles.manage}>
            <a href={MANAGE_SUPPORT_URL}>Already giving? Manage my support</a>
          </p>
        )}
      </section>
    </div>
  );
}
