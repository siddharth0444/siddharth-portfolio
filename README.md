# Siddharth Rajak — Portfolio

[![CI](https://github.com/siddharth0444/siddharth-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/siddharth0444/siddharth-portfolio/actions/workflows/ci.yml)
[![Live site](https://img.shields.io/badge/live-siddharth--portfolio--navy.vercel.app-1d1b19?logo=vercel)](https://siddharth-portfolio-navy.vercel.app)

[![The portfolio's link preview: I build web apps with AI people can actually use](public/og-image.png)](https://siddharth-portfolio-navy.vercel.app)

My portfolio as a Web × AI Engineer: web apps, AI agents and machine learning. It's a single-page React app styled like a notebook page, with sticky notes, taped polaroids and stacked folder-tab project cards.

## What's on the page

- **Hero:** who I am, what I do, and the roles I'm open to, with a command box that changes the page. Simple word rules pick one tool call, and the one tool that leaves the page asks first.
- **Pixel name:** squares spell WEB×AI, fly apart as a small network and land as my name. They scatter from the pointer, and a click bursts them.
- **About:** a short intro, pictures of two projects, and the tools I use.
- **One message, end to end:** an animated strip that follows a request through Deckhand, from the phone to the finished job.
- **Projects:** each card has its key result metrics, an interactive demo or preview based on the project's own results, links to the code or the live site, and a "Lab notes" page covering how it works, where it could have gone wrong and what it can't do.
  - Deckhand, with a replay of its phone-to-Mac approval flow
  - Our Strange Town, with a "Try to cheat the shop" demo that runs the same checks, in the same order, as the live server
  - Credit Risk Scorer, with a "You be the bank" demo: drag the risk threshold and try to match the model's pick on 6,000 test customers
  - SupportIQ, with a "Try a ticket" demo that runs the trained model in the browser
  - India Air Quality Analysis, with a "Pick your city" demo of the lockdown's effect on NO₂ in 12 cities
  - Three smaller builds, linked under the main cards
- **Contact:** email, LinkedIn and GitHub.

## Tech

React 19, Vite and plain CSS (one stylesheet per section). The fonts (Pixelify Sans, Space Grotesk, JetBrains Mono and Caveat) are served with the site through Fontsource.

## Motion

There's no animation library. The name is drawn on a canvas that stops as soon as the squares land, and everything else is CSS, started by `src/motion.js` when it scrolls into view. With reduced motion turned on, or without JavaScript, the page is complete and still.

## Run locally

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build in dist/, with the page's HTML pre-rendered
npm run lint     # oxlint
npm test         # unit tests, with Node's built-in test runner
```

## Tests

The logic behind the demos lives in `src/lib/` as plain functions, each with a `.test.js` file next to it. Some tests also check the demo data against the page: for example, that the Credit Risk card's "27% lower cost" and "72% of defaulters caught" still match the numbers in `credit-curve.json`, and that the SupportIQ demo gives the same answers as the Python model. GitHub Actions runs lint, tests and a build on every push.

## Project layout

```
src/
  data.js          all the page text: links, projects, experience, certifications
  labNotes.js      the lab notes for each project
  motion.js, .css  how things arrive as you scroll
  lib/             logic behind the demos, with tests
  sections/        one component and one stylesheet per section
  assets/          project pictures and the small JSON files the demos read
scripts/           rebuild the demo data from each project's results, and pre-render the page
public/            favicon, preview image, robots.txt, sitemap and 404 page
vercel.json        security and caching headers
```

Each project's lab notes have their own link, such as `/#notes-credit-risk`, so you can send someone straight to them.

## Editing content

All the text lives in `src/data.js`: links, project details, metrics and skills. The lab notes are in `src/labNotes.js`. The pictures in the About section are in `src/assets/figures/`.

Three demos read small JSON files in `src/assets/data/`. To rebuild them after the projects' results change:

```bash
node scripts/build-credit-curve.mjs path/to/credit-risk-scorer/reports/tables/predictions.csv
node scripts/build-no2-cities.mjs path/to/india-air-quality-analysis/reports/tables/lockdown_by_city_NO2.csv
python scripts/build-supportiq-model.py path/to/supportiq-customer-support-intelligence   # needs that repo's Python environment
```
