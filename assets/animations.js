const intro = document.getElementById("intro");

window.addEventListener("load", () => {
    window.setTimeout(() => intro?.classList.add("is-hidden"), 1250);
});

const cursorGlow = document.getElementById("cursor-glow");
const cursorDot = document.getElementById("cursor-dot");
const cursorRing = document.getElementById("cursor-ring");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let ringX = mouseX;
let ringY = mouseY;

if (finePointer.matches) {
    window.addEventListener("mousemove", (event) => {
        mouseX = event.clientX;
        mouseY = event.clientY;

        if (cursorGlow) {
            cursorGlow.style.left = `${mouseX}px`;
            cursorGlow.style.top = `${mouseY}px`;
        }
        if (cursorDot) {
            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;
        }
    }, { passive: true });

    const animateCursor = () => {
        ringX += (mouseX - ringX) * 0.14;
        ringY += (mouseY - ringY) * 0.14;
        if (cursorRing) {
            cursorRing.style.left = `${ringX}px`;
            cursorRing.style.top = `${ringY}px`;
        }
        requestAnimationFrame(animateCursor);
    };
    animateCursor();

    document.querySelectorAll("a, .card, .skill-tag").forEach((element) => {
        element.addEventListener("mouseenter", () => cursorRing?.classList.add("is-active"));
        element.addEventListener("mouseleave", () => cursorRing?.classList.remove("is-active"));
    });
}

const scrollProgress = document.getElementById("scroll-progress");
const navLinks = [...document.querySelectorAll(".nav-links a")];
const sections = [...document.querySelectorAll("header[id], section[id]")];

const updatePageMotion = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    if (scrollProgress) {
        scrollProgress.style.transform = `scaleX(${progress})`;
    }

    let currentId = "";
    sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - window.innerHeight * 0.38) {
            currentId = section.id;
        }
    });
    navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
};

window.addEventListener("scroll", updatePageMotion, { passive: true });
updatePageMotion();

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if (finePointer.matches && !reduceMotion.matches) {
    document.querySelectorAll(".card").forEach((card) => {
        card.addEventListener("mousemove", (event) => {
            const rect = card.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;
            card.style.transform =
                `perspective(900px) rotateX(${-y * 2.5}deg) rotateY(${x * 2.5}deg) translateZ(0)`;
        });
        card.addEventListener("mouseleave", () => {
            card.style.transform = "";
        });
    });
}
