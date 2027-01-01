# Style guide

How the Christ in Song web app looks, and where to change it.

The look is black, white and grey: large bold headlines in two tones, white pill
buttons, borderless cards with big round corners, and a dot mesh with music
notes. Color appears in three places only: hymnal covers, the hymn of the day
card, and the Present view.

**See it live:** run `npm run dev` and open
[localhost:5173/style-guide](http://localhost:5173/style-guide). It shows every
token and shared component, in light and dark. It isn't in the production build.

## I want to change…

| What | Where |
| --- | --- |
| A color, for light or dark mode | `src/styles/tokens.css` |
| Text sizes, corner sizes, page width, spacing | `src/styles/tokens.css` |
| The Pine, Slate and Black backgrounds | `src/styles/stageThemes.ts` |
| The typefaces offered for lyrics | `src/styles/typefaces.ts` and the font link in `index.html` |
| The color of a hymnal's cover | `src/styles/hymnalCovers.ts` |
| Social, app store, contact and PayPal addresses | `src/data/links.ts` |
| The header or footer links | `src/Components/SiteHeader`, `src/Components/SiteFooter` |
| How a button looks, everywhere | `src/Components/Button/Button.module.scss` |
| Blog posts | `src/data/posts.ts` and `src/Pages/Blog/posts`, see [Writing a blog post](#writing-a-blog-post) |
| Page titles and descriptions, and link previews | `src/data/pageMeta.ts` and [`prerender/`](../prerender/README.md) |
| The dot drawings | `public/images/dots/*.svg` |

## Rules

1. **Use tokens, not raw values.** Write `var(--cis-card)`, not `#121214`. A raw
   color in a component breaks one of the two modes.
2. **No accent color on pages.** Gold and green accents were tried and rejected.
   Something important is white on black, or black on white in light mode.
3. **Pine, Slate and Black belong to the stage.** Only the hymn of the day card
   and the Present view use them.
4. **One primary button per view.** Everything else is `soft`.
5. **Cards have no border.** Depth comes from `page` → `card` → `raised`.
6. **Reuse before you build.** Check the component list below first. If two
   screens need the same thing, move it to `src/Components`.
7. **Check both modes, a phone width, and the keyboard** before opening a pull
   request.

## Colors

The values follow `data-mantine-color-scheme` on `<html>`, which
`src/Context/ColorMode.tsx` controls. To keep one element dark in both modes,
give it `data-theme="dark"`.

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| `--cis-page` | `#000000` | `#f5f5f5` | Page background |
| `--cis-card` | `#121214` | `#ebebeb` | Cards, tiles, sidebar |
| `--cis-raised` | `#1c1c1e` | `#e3e3e3` | Fields, soft buttons, menus, hover |
| `--cis-text` | `#f5f5f5` | `#0d0d0d` | Main text and icons |
| `--cis-text-secondary` | `#a3a3a3` | `#5d5d5d` | Supporting text |
| `--cis-text-muted` | `#8e8e93` | `#6b6b70` | Quiet half of a headline. Large text only |
| `--cis-line` | 10% white | 9% black | Hairlines |
| `--cis-primary` | `#f5f5f5` | `#0d0d0d` | Primary button, selected row |
| `--cis-on-primary` | `#0d0d0d` | `#ffffff` | Text on `--cis-primary` |
| `--cis-bar` | 84% page | 84% page | Sticky header, over a blur |
| `--cis-dots` | `#d6d6d6` | `#3a3a3a` | Dot art |

On the stage, which is dark in both modes: `--cis-stage-text`,
`--cis-stage-text-secondary`, `--cis-glass`, `--cis-glass-hover` and
`--cis-glass-line`.

### Stage themes

| Theme | Base | Accent | Name in the picker |
| --- | --- | --- | --- |
| Pine (default) | `#040906` | `#FFEFB3` | Sacred Pine & Bronze |
| Slate | `#060911` | `#CEE0F5` | Midnight Slate |
| Black | `#000000` | `#FFFFFF` | Pure Black |

Each theme also has drifting color orbs and a scrim that keeps lyrics readable.
`StageBackdrop` draws both. For lyrics, only choruses use the accent.

## Type

Everything is set in **Instrument Sans**. Headlines are bold and tightly spaced,
and usually in two tones:

```tsx
<h1>Sing together <Quiet block>in spirit and truth.</Quiet></h1>
```

| Token | Size | Use |
| --- | --- | --- |
| `--cis-text-display` | 39 to 66px | Hero headline |
| `--cis-text-title` | 36 to 56px | Hymn and page titles |
| `--cis-text-heading` | 34 to 46px | Section headings |
| `--cis-text-subheading` | 26px | Headings inside text |
| `--cis-text-card-title` | 20px | Card and panel titles |
| `--cis-text-lead` | 18.5px | Text under a headline |
| `--cis-text-body` | 17px | Body text |
| `--cis-text-label` | 16px | Navigation, list rows |
| `--cis-text-small` | 15px | Buttons, captions |

Pair sizes with `--cis-tracking-display`, `--cis-tracking-heading` or
`--cis-tracking-card-title` for letter spacing.

### Lyric typefaces

The hymn page and the Present view offer the same list, in the order of the
mobile app: SN Pro, Rubik, Lato, Google Sans, **EB Garamond** (default),
Cormorant Garamond and Baskerville. All are free to use on the web. SN Pro and
Rubik stand in for the app's SF Rounded and Proxima Nova Soft, which aren't.
"Baskerville" is Libre Baskerville.

Each entry in `typefaces.ts` has a `reading` style for the hymn page and a `stage`
style for the Present view. A saved typeface that is no longer offered becomes the
default.

Some typefaces lack letters for a hymnal. `findTypeface` then uses the entry's
`substitute` for all of that hymnal's lyrics:

| Typeface | Hymnals | Uses instead |
| --- | --- | --- |
| SN Pro, Rubik | Twi | Google Sans |
| Lato | Russian, Gikuyu, Twi | Carlito, which is drawn from Lato |
| Cormorant Garamond | Twi | EB Garamond |
| Baskerville | Russian, Twi | Noto Serif |

Before offering a new typeface, check that Google Fonts serves it with ɔ ɛ ε ḓ ḽ ṋ ṱ
ĩ ũ and Cyrillic, and in italics for choruses. Then add it to `typefaces.ts`, and
its weights to the font link in `index.html`.

Instrument Sans has no letters for Russian, Twi, Tshivenda or Gikuyu, so
`getInterfaceFont` gives Inter for titles in those hymnals.

## Shape, space and motion

| Token | Value | Use |
| --- | --- | --- |
| `--cis-radius-row` | 16px | Rows in a list |
| `--cis-radius-card` | 28px | Cards, menus |
| `--cis-radius-hero` | 32px | The largest cards |
| `--cis-radius-pill` | 999px | Buttons, fields, segmented controls |
| `--cis-page-width` | 1264px | Content width, including gutters |
| `--cis-gutter` | 24px, 16px on phones | Space at the page's sides |
| `--cis-grid-gap` | 16px | Between cards |
| `--cis-section-gap` | 120px, 72px up to 900px | Between page sections |
| `--cis-header-height` | 84px | Sticky header |
| `--cis-control-height` | 46px | Smallest button, comfortable to tap |
| `--cis-ease` | `cubic-bezier(0.32, 0.72, 0, 1)` | Panels and slides |

Two breakpoints: **900px** (one column) and **640px** (phone). CSS variables
don't work in media queries, so write the numbers.

Every animation needs a `prefers-reduced-motion` rule that turns it off.

## Components

All in `src/Components/<Name>/<Name>.tsx`, each with its own `.module.scss`.

| Component | What it is |
| --- | --- |
| `PageLayout`, `Container` | Page frame with header and footer, and the centered column |
| `SiteHeader`, `SiteFooter`, `Wordmark` | Site navigation. The hymn page uses `<SiteFooter simple />`, with only the copyright and Support |
| `ColorModeButton` | Light and dark toggle |
| `Button` | Pill button. `primary`, `soft`, or `glass` on the stage. Give it `to` for a route, `href` for a link |
| `IconButton` | Round button with one icon and a required `label` |
| `Quiet` | The muted half of a headline |
| `SearchField` | Search box with a clear button |
| `SegmentedControl` | One choice of a few. `strong`, `subtle` or `stage` |
| `LegalPage` | Layout of the Privacy Policy and Terms of Use. Pass the text as `sections` |
| `LinkCard` | Card with links to other sites |
| `PopoverPanel`, `PanelSection` | Raised panel for menus and options |
| `Dropdown` | Menu that picks one option, such as a typeface |
| `TextSizeStepper` | Smaller and larger text |
| `HymnalCover` | Small book in the hymnal's color |
| `HymnalTile` | Card that opens a hymnal |
| `HymnalsStatus`, `LoadError`, `Skeleton` | Loading and failure states |
| `MobileAppBanner` | App install banner. Its looks can change, its logic shouldn't |
| `PresentView` | A hymn full screen, one verse at a time. Mount it to start, unmount it to stop |
| `TextFormatIcon` | "Aa", for buttons that open text options |
| `StageLyrics` | One verse or chorus on the stage, for the Present view and the hymn of the day |
| `VerseDots` | A dot for each verse, between previous and next. Used in the same two places |
| `StageBackdrop` | Moving background for a stage theme |
| `DotArt` | Dot mesh: `stars`, `frame`, `staff` or `waves` |

Shared logic in `src/utils`:

| Helper | What it does |
| --- | --- |
| `useDismiss` | Closes a menu on Escape or a press outside it |
| `useHymnMatches` | Finds hymns by number, title or lyrics, in one hymnal or in `ALL_HYMNALS` |
| `useAllHymns` | Numbers and titles of every hymnal, for the search on the home page |
| `getHymnParts`, `getStageLabel`, `getTextFit` | Verses and choruses in singing order, their label on the stage, and how big they can be |
| `useCopyLink` | Copies the address of the page, with a label that says how it went |
| `useReadingSettings` | Typeface, size and alignment of lyrics on the hymn page |
| `sortHymnals`, `filterHymnals` | Order of the hymnals, and finding one by title or language |
| `useStageText` | Typeface and size in the Present view |
| `useBrowserFullscreen`, `useCoverPage` | For a view that covers the whole page |
| `useStageTheme` | The stage background the visitor picked |

Icons come from `@tabler/icons-react`, at 18 to 22px with `stroke={1.8}`.

### Parts of the hymn page

In `src/Pages/SongPage`. `SongPage.tsx` loads the data and passes it down.

| Part | What it is |
| --- | --- |
| `SongHeader` | Top bar: list toggle, light and dark, **Present** |
| `HymnSidebar` | Hymnal picker, search, sort and the hymn list. Up to 900px it is a view of its own |
| `HymnalPicker` | Panel that switches hymnal and keeps the hymn number |
| `HymnBanner` | Number, title and hymnal. Also marks a second hymn, such as 84a, without the hymnal |
| `HymnTools` | **Text format** and **Copy link**, above the lyrics on wide screens |
| `HymnMenu` | The "more" button in the top bar up to 900px: text format, copy link, light and dark |
| `TextFormatOptions` | Typeface, size and alignment. Used by the two above |
| `HymnLyrics` | Verses, chorus cards, and the banner of a second hymn |
| `HymnNeighbors` | Previous and next hymn |

The chorus card is only as wide as its lyrics. Its label sits above it, and the
slim gray bar sits inside it.

Some numbers hold two hymns, such as 84 and 84a. The API marks the second one
with a `heading` block, and `getHymnParts` sets `subHymn` on the parts after it.
The hymn page shows it in the same `HymnBanner` as the main hymn, with `isSubHymn`:
smaller text, and only as tall as its number and title.
The Present view has no slide for it: the top bar shows its number and title,
and the label reads "84a · Verse 1".

### Present view

In `src/Components/PresentView`, used by the hymn page and the hymn of the day.

- Lyrics come from `StageLyrics`, which the hymn of the day card uses too: white
  verses, and choruses in italics and the theme's accent. Change it there and both follow.
- The typeface picked here also applies to the card. The text size doesn't.
- The last hymn stays up until the next one has loaded.
- Browsers without full screen, such as Safari on iPhone, still get the view over
  the whole page.

| Key | What it does |
| --- | --- |
| Right, Page Down, space | Next verse. Swipe left on a touch screen |
| Left, Page Up | Previous verse. Swipe right on a touch screen |
| Digits, then Enter | Go to another hymn in the hymnal |
| H | Hide or show the controls. The lyrics and their label, such as "Verse 1", stay. A tap shows the controls again |
| Escape | Close the open panel, show the controls, or close the view |

### Adding a component

1. Create `src/Components/<Name>/<Name>.tsx` and `<Name>.module.scss`.
2. Style it with tokens only.
3. Add it to `src/Pages/StyleGuide/StyleGuide.tsx` and to the table above.

## Writing a blog post

1. Add its title, summary, topic and date to `src/data/posts.ts`.
2. Write the text in a new file in `src/Pages/Blog/posts`, and list it in
   `index.ts` there. Use `p`, `h2`, `ol` for steps, and `SongLink` for a card that
   opens a hymn or hymnal. `Recording` shows a screen recording from
   `public/recordings` (an `.mp4`, and a `.jpg` to show before it plays), and
   `RecordingRow` puts tall ones side by side. Cut the status bar off first.
   `Screenshot` shows a picture from `public/images/blog`, `Reviews` shows app reviews
   as cards to swipe through (word for word, without names), and a `blockquote` with a
   `cite` shows a Bible verse. `SupportCall` is a card that opens the Support page.
   Moving drawings for a section are in `src/Pages/Blog/Illustrations`. `useSteps` there
   times them, pauses them, and keeps them still for visitors who ask for less motion.
3. If you like, draw a picture for it in `src/Pages/Blog/PostPicture`. Without one it
   gets the music notes.

**A post appears by itself on its date.** Until then only local runs and pull request
previews show it. The Blog links in the header and footer appear with the first post.

## Changing the Privacy Policy or Terms

The text is in `src/Pages/PrivacyPolicy` and `src/Pages/Terms`. When it changes,
update `effectiveDate` and the same date inside the text. Keep each section's `id`,
since people may have linked to it.

## Changing how people give

Amounts are in `src/Pages/Support/SupportCard/giving.ts`. The smallest and largest
are also in `server/src/support.ts`, so change both.

Payments go through Stripe once `VITE_SUPPORT_SERVICE_URL` is set, and through
PayPal, one time only, until then. The small service that opens Stripe's payment
page is in `server/`, and [its README](../server/README.md) has the setup.

The page says "support" or "contribution", never "donation", since Faith Unfeigned
isn't a charity.

## Behavior to keep

These are easy to break when restyling a screen.

| Behavior | Where |
| --- | --- |
| Safari's own "open in app" banner on iPhone and iPad | `apple-itunes-app` tag in `index.html` |
| App banner on Android, and in other browsers on iPhone and iPad. Closing it hides it for 30 days | `src/Components/MobileAppBanner`, `src/utils/mobileAppBanner.ts` |
| `/` opens the last hymn for someone who has picked a hymnal. `/#hymnals` and `/#apps` always show the home page | `src/Pages/Homepage` |
| "Open hymnal" goes to the last hymnal opened, even after "Home". On a first visit it goes to Christ In Song in English | `src/utils/useContinueReadingUrl.ts` |
| "Home" on the hymn page forgets the picked hymnal, so `/` shows the home page again | `src/Pages/SongPage` |
| `textSize` is saved as 1.2 for 100%, as it was before the redesign | `src/utils/useReadingSettings.ts` |
| `/info`, a page the redesign removed, goes to `/` | `src/App.tsx` |
| Old links with a folder, `/songs/kikuyu/gikuyu/1` | `LegacySongRedirect` in `src/App.tsx` |
| Each page sets its title, description and canonical address with `usePageMeta`. Safari shares the canonical address | `src/utils/usePageMeta.ts` |
| Page addresses: `/songs/:key/:number`, `/blog`, `/blog/:slug`, `/support`, `/privacy-policy`, `/terms` | `src/App.tsx` |
| Saved settings in local storage: `preferredHymnal`, `lastOpenedHymn`, `lastOpenedHymnal`, `colorMode`, `textSize`, `hymnListSortOrder`, `hymnListOpen`, `lyricsTypeface`, `lyricsAlignment`, `stageTheme`, `stageTypeface`, `stageTextSize` | Keep the names, or people lose their settings |
