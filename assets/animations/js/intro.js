const introElement = document.getElementById("intro");
const introCounter = document.getElementById("intro-counter");

if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}

function keepIntroAtTop() {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
}

keepIntroAtTop();
window.addEventListener("DOMContentLoaded", keepIntroAtTop);
window.addEventListener("load", keepIntroAtTop);
window.setTimeout(keepIntroAtTop, 100);
window.setTimeout(keepIntroAtTop, 700);
window.setTimeout(keepIntroAtTop, 1500);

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

function hideIntro() {
    if (introElement) {
        introElement.classList.add("is-hidden");
    }
}

if (introElement) {
    introElement.classList.remove("is-hidden");
    introElement.style.visibility = "visible";
    introElement.style.opacity = "1";
}
window.scrollTo(0, 0);

window.setTimeout(hideIntro, 6000);
window.setTimeout(() => {
    if (introElement) {
        introElement.style.setProperty("display", "none", "important");
    }
}, 7200);

window.addEventListener("load", () => {
    window.scrollTo(0, 0);
});
