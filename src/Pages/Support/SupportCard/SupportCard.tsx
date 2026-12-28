import { useId, useState } from "react";

import styles from "./SupportCard.module.scss";
import { AMOUNTS, cleanAmount, DEFAULT_AMOUNT, formatAmount, getPaymentUrl, MINIMUM_AMOUNT } from "./giving";
import { Button } from "../../../Components/Button/Button";
import { DotArt } from "../../../Components/DotArt/DotArt";

/** Picks an amount and continues to the payment page. */
export function SupportCard() {
  const [pickedAmount, setPickedAmount] = useState(DEFAULT_AMOUNT);
  const [ownAmount, setOwnAmount] = useState("");
  const noteId = useId();

  const isOwn = ownAmount !== "";
  const amount = isOwn ? Number(ownAmount) || 0 : pickedAmount;
  const isEnough = amount >= MINIMUM_AMOUNT;

  return (
    <div className={styles.frame}>
      <DotArt name="frame" className={styles.dots} />
      <section className={styles.card} aria-label="Choose your support">
        <div className={styles.amounts} role="group" aria-label="Amount in US dollars">
          {AMOUNTS.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={!isOwn && value === pickedAmount}
              onClick={() => {
                setPickedAmount(value);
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
        {isEnough ? (
          <Button
            className={styles.give}
            size="large"
            fullWidth
            href={getPaymentUrl(amount)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Give {formatAmount(amount)} once
          </Button>
        ) : (
          <Button className={styles.give} size="large" fullWidth disabled>
            Enter an amount
          </Button>
        )}
        <p id={noteId} className={styles.note} aria-live="polite">
          {isEnough
            ? "You’ll pay on PayPal’s secure page. This is a single payment."
            : `Please enter ${formatAmount(MINIMUM_AMOUNT)} or more.`}
        </p>
      </section>
    </div>
  );
}
