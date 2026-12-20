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

## Content

Hymnals, hymn lists, lyrics and search come from the
[Christ In Song Content API](https://faith-unfeigned.github.io/cis-content-api/),
so content changes show up without a new deploy. The base URL and all requests
are in [`src/api/contentApi.ts`](src/api/contentApi.ts).

## Features

- Song listing
- Song Preview
