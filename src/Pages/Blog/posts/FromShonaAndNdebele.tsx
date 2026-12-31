import { FEEDBACK_URL } from "../../../data/links";
import { SongLink } from "../SongLink/SongLink";

export function FromShonaAndNdebele() {
  return (
    <>
      <p>
        Christ in Song started long ago, to provide digital hymnals in our local languages, Shona and Ndebele.
      </p>
      <h2>27 hymnals today</h2>
      <p>Contributors around the world provide the lyrics and proofread them, one hymn at a time.</p>
      <SongLink hymnalKey="ndebele" title="UKrestu Esihlabelelweni" details="Ndebele/IsiZulu, 300 hymns" />
      <h2>Help with your language</h2>
      <p>
        If you find a mistake, or your hymnal is missing, tell us on the <a href={FEEDBACK_URL}>feedback board</a>.
      </p>
    </>
  );
}
