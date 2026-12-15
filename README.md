# Session 17 — Final Bootstrap page: navbar, carousel and cards

Session 17: the final Bootstrap task - a complete dark page built from the components covered in the course.

## What the page does

A finished page: a dark navbar with a brand and four links, a three-slide hero carousel with overlay text, two buttons, prev/next arrows and indicators, and a row of three cards whose buttons are deliberately styled three different ways (filled, text-only, small filled). One card per row on phones. A small extra layer adds a sticky glass navbar, a staggered card reveal, a sheen on the filled buttons and a signature line.

## Screenshot

![Session 17 page](screenshot.jpg)

## Tech used

HTML5, Bootstrap 6.0.0-alpha.2 (local CSS and JS bundle, loaded as an ES module with a CDN fallback), custom CSS, vanilla JavaScript.

## How to open it

Open `index.html` in any modern browser. Nothing to install and no build step.
The Bootstrap stylesheets and scripts are kept inside the repository, so the page also works offline.
Some sessions need an HTTP server instead of a double click (the Bootstrap JavaScript is an ES module, which browsers block on `file://`); in that case run `python3 -m http.server` in the folder and open `http://localhost:8000`.

## File structure

```
index.html — page markup
css/bootstrap.min.css — Bootstrap 6 stylesheet
css/style.css — my own styles, including the added touch layer
js/bootstrap.bundle.min.js — Bootstrap 6 JS bundle
js/script.js — carousel behaviour and the touch layer
img/ — slide and card photographs
NOTES.pdf — full written notes for the task
OUTPUT.pdf — rendered desktop and mobile output
```

## Notes

Written as part of the Creativa Front-End course, Bootstrap track.
