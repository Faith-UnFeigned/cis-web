import styles from "./SupportCall.module.scss";
import { Button } from "../../../Components/Button/Button";

/** A card in a post that asks for support, and opens the Support page. */
export function SupportCall({ title, text }: { title: string; text: string }) {
  return (
    <aside className={styles.call}>
      <div>
        <strong>{title}</strong>
        <p>{text}</p>
      </div>
      <Button to="/support">Support the project</Button>
    </aside>
  );
}
