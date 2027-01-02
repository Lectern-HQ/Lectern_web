# Lectern website

The website of [Lectern](https://lecternstudy.com), an app for Mac and Windows that turns a recorded lecture into a
transcript with timestamps. It has the download and pricing page, the legal pages, the changelog, and the pages that
give a buyer their licence key. Built with React, TypeScript, Tailwind CSS and Vite.

## Run it

    npm ci
    npm run dev

## Check it

    npm test
    npm run lint
    npm run build

`npm run build` writes the site to `dist`; `npm run preview` serves it.

The version and the download links come from `public/updates/latest.json`, which the app's release script writes and the
app's updater reads. A broken file fails the build.

## Deploy

A push to `main` lints, tests and builds the site, then puts it live on GitHub Pages. Every change that lands on `main`
is live.
