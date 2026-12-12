const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const rail = document.createElement("div");
rail.className = "cinematic-rail";
document.body.appendChild(rail);

const wipe = document.createElement("div");
wipe.className = "cinematic-wipe";
document.body.appendChild(wipe);

document.querySelectorAll(".section-header h2").forEach((heading) => {
    const words = heading.textContent.trim().split(/\s+/);
    heading.innerHTML = words.map((word, index) =>
        `<span class="heading-word" style="--word-index:${index}">${word}</span>`
    ).join(" ");
});

document.querySelectorAll(".card, .contact-item, .lang-card, .skill-tag").forEach((element) => {
    element.classList.add("scroll-float");
});

let railTimer = 0;
let lastScroll = window.scrollY;
window.addEventListener("scroll", () => {
    if (reduceMotion.matches) return;

    const currentScroll = window.scrollY;
    const delta = currentScroll - lastScroll;
    lastScroll = currentScroll;

    document.querySelectorAll(".scroll-float").forEach((element) => {
        const rect = element.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        const centerOffset = rect.top + rect.height / 2 - window.innerHeight / 2;
        const parallax = Math.max(-7, Math.min(7, centerOffset * -0.008));
        element.style.translate = `0 ${parallax}px`;
    });

    if (Math.abs(delta) > 8) {
        window.clearTimeout(railTimer);
        rail.classList.remove("is-traveling");
        void rail.offsetWidth;
        rail.classList.add("is-traveling");
        railTimer = window.setTimeout(() => rail.classList.remove("is-traveling"), 1300);
    }
}, { passive: true });

if (finePointer.matches && !reduceMotion.matches) {
    document.querySelectorAll(".skill-tag").forEach((tag) => {
        tag.addEventListener("mousemove", (event) => {
            const rect = tag.getBoundingClientRect();
            const x = event.clientX - rect.left - rect.width / 2;
            const y = event.clientY - rect.top - rect.height / 2;
            tag.style.setProperty("--magnet-x", `${x * 0.16}px`);
            tag.style.setProperty("--magnet-y", `${y * 0.16}px`);
        });
        tag.addEventListener("mouseleave", () => {
            tag.style.setProperty("--magnet-x", "0px");
            tag.style.setProperty("--magnet-y", "0px");
        });
    });
}

document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
        if (reduceMotion.matches) return;
        wipe.classList.remove("is-active");
        void wipe.offsetWidth;
        wipe.classList.add("is-active");
    });
});
