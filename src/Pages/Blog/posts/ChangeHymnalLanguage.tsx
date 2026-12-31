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
      <h2>On the website</h2>
      <p>
        Choose a hymnal on the home page. When a hymn is open, the picker is at the top of the hymn list. You can
        search it by title or language.
      </p>
      <SongLink hymnalKey="shona" title="Kristu MuNzwiyo" details="Shona, 300 hymns" />
    </>
  );
}
