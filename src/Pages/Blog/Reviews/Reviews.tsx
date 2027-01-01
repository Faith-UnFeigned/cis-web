import { useRef } from "react";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";

import styles from "./Reviews.module.scss";
import { IconButton } from "../../../Components/IconButton/IconButton";

export interface Review {
  text: string;
  store: "App Store" | "Google Play";
  /** Month and year, such as "May 2024". */
  date: string;
}

/** App reviews as a row of cards, to swipe through or move with the buttons. Without names. */
export function Reviews({ reviews }: { reviews: Review[] }) {
  const listRef = useRef<HTMLUListElement>(null);

  const move = (direction: 1 | -1) => {
    const list = listRef.current;
    const card = list?.firstElementChild;
    if (!list || !card) return;
    // Back to the other end after the last card.
    const end = list.scrollWidth - list.clientWidth;
    const isAtEdge = direction === 1 ? list.scrollLeft >= end - 1 : list.scrollLeft <= 1;
    const next = list.scrollLeft + direction * (card.clientWidth + parseFloat(getComputedStyle(list).columnGap));
    const left = isAtEdge ? (direction === 1 ? 0 : end) : next;
    const isStill = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({ left, behavior: isStill ? "auto" : "smooth" });
  };

  return (
    <section className={styles.reviews} aria-label="App reviews">
      <div className={styles.heading}>
        <strong>What people wrote</strong>
        <IconButton label="Previous review" onClick={() => move(-1)}>
          <IconChevronLeft size={20} stroke={1.8} />
        </IconButton>
        <IconButton label="Next review" onClick={() => move(1)}>
          <IconChevronRight size={20} stroke={1.8} />
        </IconButton>
      </div>
      {/* Takes the focus, so that the arrow keys scroll it. */}
      <ul ref={listRef} tabIndex={0} aria-label="Reviews">
        {reviews.map(({ text, store, date }) => (
          <li key={text}>
            <blockquote>“{text}”</blockquote>
            <p>
              {store} review
              <span>{date}</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
