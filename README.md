# Task 17: Final Bootstrap Page

**Author:** Ahmed Gaber  
**Course:** Front-End, Session 17

## Assignment

Recreate the supplied task reference with a navbar, a working three-slide carousel, and three image cards. Keep the four navbar labels from the reference: Home, About, Contact us, and Pages. The card section must use `form-control`, `form-control-lg`, and a `btn btn-link` link. The lecturer also asked for a text list of the utility class families covered in the lesson. That list is in `classes.txt`.

## Page

The page has a dark navbar, a three-slide hero carousel with previous and next controls and slide indicators, and three responsive cards. Each card has a search text field. The second card uses Bootstrap's `btn btn-link` class; the first and third use the project's button styles. The custom script runs the carousel, pauses it while the pointer is over the hero, updates the active indicator, and adds the navbar scroll effect and card reveal. The card reveal respects reduced-motion settings.

The navbar brand reads `Brand Name`. The browser tab title in `index.html` is `NEXORA | Final Bootstrap Task`.

## Lecture requirements

- [x] Navbar with the four reference link labels.
- [x] Three-slide carousel with previous and next controls and indicators.
- [x] Three cards with images.
- [x] Each card includes `form-control` and `form-control-lg`.
- [x] One card link uses `btn btn-link`.
- [x] `classes.txt` lists the utility class groups requested in the lecture: colors, backgrounds, display, float, overflow, position, alignment, flex, justification, width, height, margin, padding, font, text, and border.
- [x] Layout stacks the cards on narrow screens.

## Files and folders

| Path | Description |
| --- | --- |
| `index.html` | Page markup, navbar, carousel, cards, and document title. |
| `README.md` | Project overview, setup, file list, and lecture checklist. |
| `classes.txt` | The lecture's required utility class list. |
| `NOTES.pdf` | Notes on the task and implementation. |
| `OUTPUT.pdf` | Rendered page previews. |
| `css/bootstrap.min.css` | Local Bootstrap stylesheet. |
| `css/style.css` | Page layout, colors, cards, and custom responsive styles. |
| `img/card-1.jpg` | Image for card one. |
| `img/card-2.jpg` | Image for card two. |
| `img/card-3.jpg` | Image for card three. |
| `img/favicon.png` | Browser tab icon. |
| `img/slide-1.jpg` | First carousel image. |
| `img/slide-2.jpg` | Second carousel image. |
| `img/slide-3.jpg` | Third carousel image. |
| `js/bootstrap.bundle.min.js` | Local Bootstrap JavaScript bundle. Its header identifies Bootstrap v6.0.0-alpha.2. |
| `js/script.js` | Carousel setup, navbar behavior, and card reveal. |

## Framework and assets

The project includes a local Bootstrap stylesheet and a local Bootstrap JavaScript bundle, version 6.0.0-alpha.2. `js/script.js` loads the bundle as an ES module and includes a jsDelivr CDN fallback. When opened directly from `file://`, the script selects that CDN fallback. The page's CSS, images, and JavaScript source files are in the project folders.

## Run locally

From the project folder, start a local static server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000/` in a browser. No build step or package installation is required.

## Links

### Demo links

- Vercel: https://session-17-gvxf.vercel.app
- Netlify from GitHub: https://task-17-cr.netlify.app

### Repository and other links

- Repository: https://github.com/gaber111/Session-17
- GitHub Pages: https://gaber111.github.io/Session-17/ (published, but currently serves an older page version and is flagged by Google Safe Browsing)
- Netlify manual deploy: not published yet.

Use Vercel or Netlify from GitHub for the current demo.
