import type { ReactNode } from "react";

import styles from "./PostPicture.module.scss";
import { DotArt } from "../../../Components/DotArt/DotArt";
import { HymnalCover } from "../../../Components/HymnalCover/HymnalCover";
import { Quiet } from "../../../Components/Quiet/Quiet";

/** What is drawn for each post, by its slug. A post without one gets the music notes alone. */
const PICTURES: Record<string, ReactNode> = {
  "new-christinsong-app": (
    <>
      <DotArt name="waves" className={styles.dots} />
      <div className={styles.window}>
        <div>
          <strong>
            Sing together <Quiet block>in spirit and truth.</Quiet>
          </strong>
          <span className={styles.field} />
        </div>
        <p className={styles.stage}>
          Mighty rock in a weary land,
          <em>Cooling shade on the burning sand</em>
        </p>
      </div>
    </>
  ),
  "change-hymnal-language": (
    <>
      <DotArt name="waves" className={styles.dots} />
      <div className={styles.books}>
        {["sdah", "english", "shona", "swahili"].map((key) => (
          <HymnalCover key={key} hymnalKey={key} size="huge" />
        ))}
      </div>
    </>
  ),
  "where-is-the-edit-button": (
    <>
      <DotArt name="staff" className={styles.dots} />
      <p className={styles.correction}>
        Cooling shade on
        <br />
        <s>then</s> <u>the</u> burning sand
      </p>
    </>
  ),
  "from-shona-and-ndebele": (
    <>
      <DotArt name="waves" className={styles.dots} />
      <p className={styles.names}>
        Kristu MuNzwiyo <Quiet block>UKrestu Esihlabelelweni</Quiet>
      </p>
    </>
  ),
};

/** The drawing at the top of a post and on its card. Decorative. Give it a height and a background. */
export function PostPicture({ slug, className }: { slug: string; className: string }) {
  return (
    <div aria-hidden="true" className={`${styles.picture} ${className}`}>
      {PICTURES[slug] ?? <DotArt name="staff" className={styles.dots} />}
    </div>
  );
}
