![Session 17 – Final Bootstrap Page: Navbar, Carousel and Cards](banner.jpg)

# Session 17 – Final Bootstrap Page: Navbar, Carousel and Cards

**The course’s final Bootstrap task: a dark page built from a navbar, a three-slide carousel and three cards.**

![HTML5](https://img.shields.io/badge/HTML5-1f2937?style=flat-square) ![Bootstrap 6.0.0-alpha.2](https://img.shields.io/badge/Bootstrap%206.0.0-alpha.2-1f2937?style=flat-square) ![CSS3](https://img.shields.io/badge/CSS3-1f2937?style=flat-square) ![JavaScript](https://img.shields.io/badge/JavaScript-1f2937?style=flat-square)

🔗 **Live demo:** [https://gaber111.github.io/Session-17/](https://gaber111.github.io/Session-17/)

## 📖 1. Project Overview

The last task of the track: build one complete dark page out of the Bootstrap components covered in the course.

The page has a navbar with a brand and four links, a hero carousel with three slides (photo, overlay text, two buttons, arrows and indicators), and a row of three cards whose buttons are deliberately styled three different ways. On a phone the cards go to one per row. Bootstrap is loaded from local files, and a small custom layer adds the sticky blurred navbar, the card reveal and the button sheen.

## 📁 2. Project Structure

```text
📦 Session-17
 ┣ 📜 NOTES.pdf
 ┣ 📜 OUTPUT.pdf
 ┣ 📜 index.html
 ┣ 📂 css/
 ┃ ┣ 📜 bootstrap.min.css
 ┃ ┗ 📜 style.css
 ┣ 📂 img/
 ┃ ┣ 📜 card-1.jpg
 ┃ ┣ 📜 card-2.jpg
 ┃ ┣ 📜 card-3.jpg
 ┃ ┣ 📜 favicon.png
 ┃ ┣ 📜 slide-1.jpg
 ┃ ┣ 📜 slide-2.jpg
 ┃ ┗ 📜 slide-3.jpg
 ┣ 📂 js/
 ┃ ┣ 📜 bootstrap.bundle.min.js
 ┃ ┗ 📜 script.js
```

### File Description

| File / Folder | Description |
| --- | --- |
| `NOTES.pdf` | Written notes for the session. |
| `OUTPUT.pdf` | Rendered output of the page. |
| `index.html` | Page markup. |
| `css/` | Stylesheets. |
| `img/` | Images used by the page. |
| `js/` | Scripts. |

## 🛠️ 3. Concepts Used

### 3.1 The navbar

A `navbar` with a `navbar-brand` on one side and a list of `nav-link` items on the other, stretched full width by a `container-fluid`.

| Tag / Property | Description |
| --- | --- |
| `navbar` | The bar component. |
| `navbar-brand` | The site name. |
| `nav-link` | The four links. |

```html
<a class="navbar-brand" href="#">Brand Name</a>
```

### 3.2 The carousel

Three `carousel-item` slides inside a `carousel-inner`. The arrows and dots carry `data-bs-*` attributes, so the bundle drives them from the markup without any custom JavaScript.

| Tag / Property | Description |
| --- | --- |
| `carousel-item` | One slide. |
| `data-bs-slide` | `prev` or `next` for the arrows. |
| `data-bs-slide-to` | Jumps to a slide from a dot. |

```html
<div class="carousel-indicators">
                    <button type="button" class="active" data-bs-target="#heroCarousel" data-bs-slide-to="0"
                        aria-label="Slide 1"></button>
                    <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1"
                        aria-label="Slide 2"></button>
                    <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2"
                        aria-label="Slide 3"></button>
                </div>
```

### 3.3 Three button styles

The cards exist to show three ways of using the same button component: filled full width, text only, and a small filled button.

| Tag / Property | Description |
| --- | --- |
| `btn-solid` | The filled button. |
| `btn-text` | The text-only button. |
| `theme-primary / theme-danger` | The colour classes in Bootstrap 6. |

```html
<a href="#" class="btn btn-solid theme-primary card-btn-full">Go somewhere</a>
```

### 3.4 Loading Bootstrap 6 as an ES module

The Bootstrap 6 bundle ends with an `export` statement, so a normal script tag fails. The page loads it with a dynamic `import()`: the local copy first, and the CDN copy when the page is opened from the file system.

| Tag / Property | Description |
| --- | --- |
| `import()` | Loads the bundle as a module at runtime. |
| `location.protocol` | Chooses the local file or the CDN copy. |

```javascript
"), so a normal
   <script src="bootstrap.bundle.min.js"> tag throws
   "Unexpected token 'export'" and nothing on the page works.

   So this file stays a normal script and pulls the bundle in
   with import(). Two copies are used:
     - js/bootstrap.bundle.min.js  (shipped in the folder, used
       when the page is served over http/https)
     - the CDN copy, used when the page is opened straight from
       the 
```

### 3.5 Respecting reduced motion

Every transition and reveal in the custom layer is switched off when the system asks for reduced motion, and the cards are never hidden when JavaScript is unavailable.

| Tag / Property | Description |
| --- | --- |
| `prefers-reduced-motion` | The media query that turns the motion off. |
| `.js-reveal` | Added by the script only, so content stays visible without it. |

```css
@media (prefers-reduced-motion: no-preference) {
    /* only active while the script has put .js-reveal on <html> */
    .js-reveal .card {
        opacity: 0;
        transform: translateY(18px);
        transition-delay: var(--reveal-delay, 0s);
    }
```

## ✅ 4. What I Learned

- Driving components from data attributes instead of custom JavaScript.
- The Bootstrap 6 colour and button class names.
- Loading an ES-module bundle without breaking a double-clicked page.
- Adding motion that switches itself off for people who ask for that.

## 🧰 5. Technologies

| Technology | Used for |
| --- | --- |
| HTML5 | Page structure |
| Bootstrap 6.0.0-alpha.2 | Navbar, carousel, cards |
| CSS3 | Custom styling and motion |
| JavaScript | Carousel behaviour and the added layer |

## 🖼️ 6. Screenshots

| Desktop | Mobile |
| --- | --- |
| ![Desktop](screenshot.jpg) | ![Mobile](mobile.jpg) |

## ▶️ 7. How to Run

Open `index.html` in any modern browser — no install and no build step.

The Bootstrap JavaScript bundle is an ES module, which browsers block on `file://`. The page handles that by falling back to the CDN copy, and if you prefer to serve it locally:

```bash
python3 -m http.server
# then open http://localhost:8000
```

## 👤 Author

**Ahmed Gaber** — Computer Science Student

<p>
  <a href="https://github.com/gaber111"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-gaber111-181717?style=flat-square&logo=github&logoColor=white"></a>
  <a href="https://www.linkedin.com/in/ahmed-gaber-0424bb344"><img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-Ahmed%20Gaber-0A66C2?style=flat-square&logo=linkedin&logoColor=white"></a>
  <a href="mailto:ahmed.kh.gaber@gmail.com"><img alt="Email" src="https://img.shields.io/badge/Email-ahmed.kh.gaber%40gmail.com-EA4335?style=flat-square&logo=gmail&logoColor=white"></a>
</p>

- GitHub: [github.com/gaber111](https://github.com/gaber111)
- LinkedIn: [ahmed-gaber-0424bb344](https://www.linkedin.com/in/ahmed-gaber-0424bb344)
- Email: [ahmed.kh.gaber@gmail.com](mailto:ahmed.kh.gaber@gmail.com)

---

*Course work for the Creativa Front-End track.*
