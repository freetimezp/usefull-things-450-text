gsap.registerPlugin(ScrollTrigger);

/* =========================================================
   LENIS
========================================================= */

const lenis = new Lenis({
    duration: 1.2,
    smoothWheel: true,
    smoothTouch: true,
    touchMultiplier: 2,
});

lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

/* =========================================================
   FALL TEXT
========================================================= */

function createFallAnimation(element) {
    const text = element.querySelector(".fall-text");

    if (!text) return;

    /*
     * Save original HTML so we can safely rebuild
     * the text into individual words.
     */

    const originalHTML = text.innerHTML;

    /*
     * Split the text manually.
     *
     * We preserve <br> elements while wrapping words.
     */

    const parts = originalHTML.split(/(<br\s*\/?>)/gi);

    let html = "";

    parts.forEach((part) => {
        if (/^<br/i.test(part)) {
            html += "<br>";
            return;
        }

        const words = part.trim().split(/\s+/);

        words.forEach((word, index) => {
            if (!word) return;

            html += `
                <span class="fall-word">
                    <span class="fall-original">${word}</span>
                </span>
            `;

            if (index < words.length - 1) {
                html += " ";
            }
        });
    });

    text.innerHTML = html;

    const words = [...text.querySelectorAll(".fall-word")];

    /*
     * Create falling masks.
     */

    const boxes = [];

    words.forEach((word) => {
        const original = word.querySelector(".fall-original");

        gsap.set(word, {
            display: "inline-block",
            position: "relative",
        });

        gsap.set(original, {
            display: "inline-block",
        });

        const rect = original.getBoundingClientRect();

        const box = document.createElement("span");

        box.className = "fall-box";

        Object.assign(box.style, {
            position: "absolute",
            top: "-2%",
            left: "50%",
            width: `${rect.width * 1.12}px`,
            height: `${rect.height * 0.96}px`,
            transform: "translateX(-50%)",
            background: getFallColor(element),
            borderRadius: "4px",
            zIndex: "5",
            pointerEvents: "none",
        });

        word.appendChild(box);

        boxes.push(box);
    });

    /*
     * Initial state.
     */

    gsap.set(boxes, {
        y: 0,
        rotation: 0,
        opacity: 1,
    });

    /*
     * Scroll animation.
     */

    const timeline = gsap.timeline({
        scrollTrigger: {
            trigger: element,
            start: "top 78%",
            once: true,
        },
    });

    timeline.to(boxes, {
        y: () => gsap.utils.random(900, 1500),
        x: () => gsap.utils.random(-180, 180),
        rotation: () => gsap.utils.random(-360, 360),
        duration: 1.25,
        ease: "power3.in",
        stagger: {
            each: 0.025,
            from: "random",
        },

        onComplete: () => {
            boxes.forEach((box) => {
                box.remove();
            });
        },
    });
}

/* =========================================================
   FALL COLORS
========================================================= */

function getFallColor(element) {
    /*
     * Light section needs dark masks.
     * Dark sections use warm / cream masks.
     */

    if (element.closest(".section--light")) {
        return "#11100e";
    }

    if (element.closest(".section--warm")) {
        return "#c69a83";
    }

    return "#e9e1d6";
}

/* =========================================================
   CREATE ALL FALL ANIMATIONS
========================================================= */

document.querySelectorAll(".fall").forEach((element) => {
    createFallAnimation(element);
});

/* =========================================================
   HERO IMAGE PARALLAX
========================================================= */

const heroImage = document.querySelector(".hero__image img");

if (heroImage) {
    gsap.to(heroImage, {
        yPercent: 8,
        scale: 1.14,
        ease: "none",

        scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
        },
    });
}

/* =========================================================
   ATMOSPHERIC GLOWS
========================================================= */

gsap.to(".atmosphere__glow--one", {
    x: "8vw",
    y: "10vh",
    scale: 1.15,
    duration: 10,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
});

gsap.to(".atmosphere__glow--two", {
    x: "-8vw",
    y: "-8vh",
    scale: 1.2,
    duration: 13,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
});

/* =========================================================
   LOVE ORB
========================================================= */

gsap.to(".love__orb", {
    x: -80,
    y: -50,
    scale: 1.1,
    rotation: 30,

    scrollTrigger: {
        trigger: ".love",
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5,
    },
});

/* =========================================================
   REFRESH
========================================================= */

window.addEventListener("load", () => {
    ScrollTrigger.refresh();
});
