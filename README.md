# Christ in Song Web

Seventh-day Adventist hymnals in many languages, for worship, devotion and
congregational singing.

**[christinsong.app](https://www.christinsong.app)** · [iPhone and iPad](https://apps.apple.com/us/app/christ-in-song-multi-language/id1067718185) · [Android](https://play.google.com/store/apps/details?id=com.tinashe.christInSong)

## Features

- **Search** every hymnal at once, by number, title or lyrics.
- **Read** in light or dark mode, with a choice of typeface, text size and alignment.
- **Present** a hymn full screen, one verse at a time, with the keyboard or by swiping.
- **Share** a link to any hymn, with its own preview image.
- **Hymn of the day** on the home page.

## Run it locally

You need [Node.js](https://nodejs.org) 20 or newer and an internet connection,
because the hymns come from an API.

```bash
git clone https://github.com/Faith-UnFeigned/cis-web.git
cd cis-web
npm install
npm run dev
```

Then open [localhost:5173](http://localhost:5173). No keys or settings are needed.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site and reloads it as you edit |
| `npm run build` | Checks types and builds the site into `dist/` |
| `npm run preview` | Serves the built site |
| `npm run lint` | Checks the code style |
| `npm test` | Runs the tests, which need no internet connection |

## Contributing

Bug reports and pull requests are welcome. For a larger change, please open an
issue first. Before you open a pull request, run `npm run build`, `npm run lint`
and `npm test`. If you changed `server/`, run its tests too.

Lyrics aren't in this repository. Report a mistake in a hymn at
[christinsong.userjot.com](https://christinsong.userjot.com), with the hymnal
and the hymn number.

## Support

Christ in Song is free. You can help cover its costs on the
[Support page](https://www.christinsong.app/support).

## License

The code in this repository is under the [Apache License 2.0](LICENSE).

The license does not cover:

- **Hymn lyrics and translations.** They come from the content API, and their
  rights stay with their owners.
- **The Christ in Song and Faith Unfeigned names, logo and app icons.** If you
  publish your own version, use your own name and icon.
- **Fonts and other third-party packages.** Each has its own license.
