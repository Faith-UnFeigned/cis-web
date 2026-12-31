import { Recording, RecordingRow } from "../Recording/Recording";
import { SongLink } from "../SongLink/SongLink";

export function ChangeHymnalLanguage() {
  return (
    <>
      <p>Every hymnal is still in the app. You choose which one is open.</p>
      <h2>In the app</h2>
      <ol>
        <li>Tap the hymnal name at the top of the screen.</li>
        <li>Pick the hymnal you want.</li>
      </ol>
      <RecordingRow>
        <Recording
          name="change-hymnal-iphone"
          label="On an iPhone: tapping the hymnal name and choosing UKrestu Esihlabelelweni, then Kristu MuNzwiyo"
          caption="iPhone"
          width={780}
          height={1596}
        />
        <Recording
          name="change-hymnal-android"
          label="On Android: tapping the hymnal name and choosing Kristu MuNzwiyo, then UKrestu Esihlabelelweni"
          caption="Android"
          width={574}
          height={1196}
        />
      </RecordingRow>
      <h2>On the website</h2>
      <p>
        Choose a hymnal on the home page. When a hymn is open, the picker is at the top of the hymn list. You can
        search it by title or language.
      </p>
      <Recording
        name="change-hymnal-desktop"
        label="On a computer: opening the hymnal picker, typing Shona and choosing Kristu MuNzwiyo"
        width={2080}
        height={1300}
      />
      <p>On a phone, tap Hymns first, then scroll to the top of the list.</p>
      <Recording
        name="change-hymnal-phone"
        label="On a phone: tapping Hymns, opening the hymnal picker, typing Shona and choosing Kristu MuNzwiyo"
        width={780}
        height={1440}
      />
      <SongLink hymnalKey="shona" title="Kristu MuNzwiyo" details="Shona, 300 hymns" />
    </>
  );
}
