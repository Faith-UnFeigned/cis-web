import { LinkPreviewIllustration, PresentIllustration, SearchIllustration } from "../Illustrations/Illustrations";
import { SongLink } from "../SongLink/SongLink";

export function NewChristInSongApp() {
  return (
    <>
      <p>The website has a new design. It is quicker to find a hymn, easier to read, and ready for singing together.</p>
      <h2>Search every hymnal at once</h2>
      <p>
        Type a number, a title or a line you remember on the home page. The search looks through all 27 hymnals.
      </p>
      <SearchIllustration />
      <h2>Present on a big screen</h2>
      <p>
        Open a hymn and press Present. One verse fills the screen at a time, on a Pine, Slate or Black background.
      </p>
      <PresentIllustration />
      <SongLink hymnalKey="english" number={32} title="32 · The Lord’s Our Rock" details="Christ In Song, English" />
      <h2>Rich link previews</h2>
      <p>Every hymn has its own link, and the preview shows its number, title and hymnal.</p>
      <LinkPreviewIllustration />
    </>
  );
}
