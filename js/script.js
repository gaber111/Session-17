/* =========================================================
   Final Bootstrap task - my own script

   Bootstrap 6 ships its JavaScript as an ES module (the file
   ends with "export { ... }"), so a normal
   <script src="bootstrap.bundle.min.js"> tag throws
   "Unexpected token 'export'" and nothing on the page works.

   So this file stays a normal script and pulls the bundle in
   with import(). Two copies are used:
     - js/bootstrap.bundle.min.js  (shipped in the folder, used
       when the page is served over http/https)
     - the CDN copy, used when the page is opened straight from
       the folder (file://), because the browser blocks module
       imports from file:// for security.
   Once the bundle is in, the data-bs-* attributes switch on, so
   the carousel arrows and the dots work from the markup alone.
   ========================================================= */

(async function () {
    const CDN = "https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js";
    const sources = location.protocol === "file:" ? [CDN] : ["./bootstrap.bundle.min.js", CDN];

    let bootstrap = null;

    for (const source of sources) {
        try {
            bootstrap = await import(source);
            break;
        } catch (error) {
            console.warn("Bootstrap could not be loaded from " + source, error);
        }
    }

    if (!bootstrap) {
        console.error("Bootstrap 6 JS was not loaded, so the carousel controls are inactive.");
        return;
    }

    const heroCarousel = document.getElementById("heroCarousel");

    if (heroCarousel) {
        const carousel = bootstrap.Carousel.getOrCreateInstance(heroCarousel, {
            interval: 6000
        });

        // Keep the dot and the active slide in step with the slide that is
        // showing. The dots move as soon as the slide starts; the item itself
        // is marked active once the scroll has finished.
        const syncDots = (index) => {
            heroCarousel.querySelectorAll(".carousel-indicators [data-bs-slide-to]").forEach((dot, i) => {
                dot.classList.toggle("active", i === index);
            });
        };

        const syncItems = (index) => {
            heroCarousel.querySelectorAll(".carousel-item").forEach((item, i) => {
                item.classList.toggle("active", i === index);
            });
            syncDots(index);
        };

        heroCarousel.addEventListener("slide.bs.carousel", (event) => syncDots(event.to));
        heroCarousel.addEventListener("slid.bs.carousel", (event) => syncItems(event.to));

        // Stop the automatic sliding while the pointer is over the hero.
        heroCarousel.addEventListener("mouseenter", () => carousel.pause());
        heroCarousel.addEventListener("mouseleave", () => carousel.cycle());
    }

    /* Highlight the navbar link that was clicked */
    const navLinks = document.querySelectorAll(".site-nav-links .nav-link");

    navLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            event.preventDefault();
            navLinks.forEach((item) => item.classList.remove("active"));
            link.classList.add("active");
        });
    });
})();

/* =========================================================
   PERSONAL TOUCH LAYER  -  behaviour
   Two small, optional things:
     1. the navbar gets .is-scrolled once the page moves
     2. the cards fade up in order when they come into view
   Delete this block (and the block with the same name in
   css/style.css) to go back to the plain task version. The
   carousel does not depend on anything here.
   ========================================================= */
(function () {
    const nav = document.querySelector(".site-nav");
    const cards = document.querySelectorAll(".cards-section .card");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* 1. glass navbar on scroll */
    if (nav) {
        let queued = false;

        const sync = () => {
            nav.classList.toggle("is-scrolled", window.scrollY > 8);
            queued = false;
        };

        window.addEventListener("scroll", () => {
            if (queued) return;
            queued = true;
            window.requestAnimationFrame(sync);
        }, { passive: true });

        sync();
    }

    /* 2. staggered reveal - only when motion is welcome and the
       browser supports IntersectionObserver; without that the
       cards are simply visible from the start */
    if (cards.length && !reduceMotion && "IntersectionObserver" in window) {
        document.documentElement.classList.add("js-reveal");

        let fired = false;

        const observer = new IntersectionObserver((entries) => {
            fired = true;
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.18, rootMargin: "0px 0px -40px 0px" });

        cards.forEach((card, index) => {
            card.style.setProperty("--reveal-delay", (index * 90) + "ms");
            observer.observe(card);
        });

        /* safety net: if the observer never reports at all, show the cards */
        window.setTimeout(() => {
            if (fired) return;
            cards.forEach((card) => card.classList.add("is-visible"));
        }, 2500);
    }
})();
