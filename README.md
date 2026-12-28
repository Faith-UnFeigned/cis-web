## Demo

[christinsong.app](https://christinsong.app/)

## Run Locally

Clone the project

```bash
  git clone https://github.com/Faith-UnFeigned/cis-web.git
```

Go to the project directory

```bash
  cd cis-web
```

Install dependencies

```bash
  npm install
```

Start the dev server

```bash
  npm run dev
```

## Design

Colors, type and shared components are described in the
[style guide](docs/STYLE_GUIDE.md). With the dev server running, see them live at
`/style-guide`.

## Content

Hymnals, hymn lists, lyrics and search come from the
[Christ In Song Content API](https://faith-unfeigned.github.io/cis-content-api/),
so content changes show up without a new deploy, apart from link previews. The base URL and all requests
are in [`src/api/contentApi.ts`](src/api/contentApi.ts).

## Link previews and SEO

Each build also writes a page, with its own title and preview image, for every
hymn. See [`prerender/`](prerender/README.md).

## Support payments

The Support page takes payments through Stripe, with a small service in
[`server/`](server/README.md). Without it, the page uses PayPal.

## Features

- Song listing
- Song Preview
