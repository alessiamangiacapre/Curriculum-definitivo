const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

document.querySelectorAll(".reveal").forEach((element) => {
    revealObserver.observe(element);
});

window.setTimeout(() => {
    document.querySelectorAll(".reveal").forEach((element) => {
        element.classList.add("active");
    });
}, 1800);

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

if (finePointer.matches && !reduceMotion.matches) {
    document.querySelectorAll(".card").forEach((card) => {
        card.addEventListener("mousemove", (event) => {
            const rect = card.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;
            card.style.transform =
                `perspective(900px) rotateX(${-y * 3}deg) rotateY(${x * 3}deg) translateZ(0)`;
        });
        card.addEventListener("mouseleave", () => {
            card.style.transform = "";
        });
    });
}
