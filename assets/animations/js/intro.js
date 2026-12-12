const introElement = document.getElementById("intro");
const introCounter = document.getElementById("intro-counter");

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let progress = 0;
    const counterTimer = window.setInterval(() => {
        progress = Math.min(100, progress + Math.ceil(Math.random() * 9));
        if (introCounter) {
            introCounter.textContent = String(progress).padStart(2, "0");
        }
        if (progress >= 100) {
            window.clearInterval(counterTimer);
        }
    }, 150);
}

window.addEventListener("load", () => {
    window.setTimeout(() => introElement?.classList.add("is-hidden"), 3500);
});

window.setTimeout(() => {
    introElement?.classList.add("is-hidden");
}, 4200);
