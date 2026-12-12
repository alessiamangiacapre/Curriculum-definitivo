const spotlight = document.createElement("div");
spotlight.className = "cinematic-spotlight";
document.body.appendChild(spotlight);

const vignette = document.createElement("div");
vignette.className = "cinematic-vignette";
document.body.appendChild(vignette);

const slice = document.createElement("div");
slice.className = "cinematic-slice";
document.body.appendChild(slice);

const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (finePointer.matches && !reduceMotion.matches) {
    window.addEventListener("mousemove", (event) => {
        spotlight.style.left = `${event.clientX}px`;
        spotlight.style.top = `${event.clientY}px`;
    }, { passive: true });
}

document.querySelectorAll(".section-header h2").forEach((heading) => {
    heading.classList.add("glitch-title");
    heading.dataset.text = heading.textContent;
});

document.querySelectorAll(".glitch-title").forEach((heading) => {
    heading.addEventListener("mouseenter", () => {
        heading.classList.remove("is-glitching");
        void heading.offsetWidth;
        heading.classList.add("is-glitching");
    });
    heading.addEventListener("animationend", () => {
        heading.classList.remove("is-glitching");
    });
});

document.querySelectorAll(".card-header").forEach((row) => {
    row.classList.add("motion-row");
});

const cinematicObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll(".motion-row").forEach((row) => {
    cinematicObserver.observe(row);
});

let sliceTimer = 0;
window.addEventListener("scroll", () => {
    if (reduceMotion.matches) return;
    window.clearTimeout(sliceTimer);
    sliceTimer = window.setTimeout(() => {
        slice.classList.remove("is-active");
        void slice.offsetWidth;
        slice.classList.add("is-active");
    }, 110);
}, { passive: true });
