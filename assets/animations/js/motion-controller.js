document.documentElement.classList.add("js-ready");

const motionReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

document.querySelectorAll(".badge, .hero-subtitle, .contact-grid").forEach((element, index) => {
    element.style.setProperty("--motion-delay", `${index * 140}ms`);
});

const revealElements = [...document.querySelectorAll(
    ".badge, .hero-subtitle, .contact-grid, .section-header, .card, .skills-tags, .lang-card"
)];

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("motion-visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: "0px 0px -5% 0px" });

    revealElements.forEach((element) => revealObserver.observe(element));
} else {
    revealElements.forEach((element) => element.classList.add("motion-visible"));
}

window.setTimeout(() => {
    revealElements.forEach((element) => element.classList.add("motion-visible"));
}, 4300);

if (finePointer.matches && !motionReduce.matches) {
    const tiltElements = document.querySelectorAll(".card, .contact-item");
    tiltElements.forEach((element) => {
        element.addEventListener("mousemove", (event) => {
            const rect = element.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;
            element.style.setProperty("--tilt-x", `${y * -4}deg`);
            element.style.setProperty("--tilt-y", `${x * 4}deg`);
            element.classList.add("motion-tilt");
        });

        element.addEventListener("mouseleave", () => {
            element.style.setProperty("--tilt-x", "0deg");
            element.style.setProperty("--tilt-y", "0deg");
            element.classList.remove("motion-tilt");
        });
    });

    document.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("mousemove", (event) => {
            const rect = link.getBoundingClientRect();
            const x = event.clientX - rect.left - rect.width / 2;
            link.style.transform = `translateX(${x * 0.08}px)`;
        });
        link.addEventListener("mouseleave", () => {
            link.style.transform = "";
        });
    });
}

const title = document.querySelector(".hero-title");
if (title && !motionReduce.matches) {
    title.classList.add("cinematic-title");
    window.setTimeout(() => title.classList.add("motion-visible"), 3900);
}

window.dispatchEvent(new Event("motioncontrollerready"));
