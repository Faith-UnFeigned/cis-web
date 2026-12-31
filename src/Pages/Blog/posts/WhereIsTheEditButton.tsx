import { FEEDBACK_URL } from "../../../data/links";
import { SongLink } from "../SongLink/SongLink";

export function WhereIsTheEditButton() {
  return (
    <>
      <p>
        The old edit button fixed a hymn on one phone only. Now each correction is made once and reaches everyone who
        sings from it.
      </p>
      <h2>How to report a mistake</h2>
      <ol>
        <li>Note the hymnal and the hymn number.</li>
        <li>Write the words as they should be.</li>
        <li>Post them on our feedback board.</li>
      </ol>
      <p>
        <a href={FEEDBACK_URL}>Open the feedback board</a>. You can read what others have reported there too.
      </p>
      <h2>What happens next</h2>
      <p>
        We correct the lyrics. Open the hymn again to see the change. One reader noticed that hymn 32 said “on then
        burning sand”. It now reads “on the burning sand” for everyone.
      </p>
      <SongLink hymnalKey="english" number={32} title="32 · The Lord’s Our Rock" details="Christ In Song, English" />
      <p>Thank you to everyone who proofreads a hymn in their own language.</p>
    </>
  );
}
