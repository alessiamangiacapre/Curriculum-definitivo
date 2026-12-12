const scrollProgress = document.getElementById("scroll-progress");
const navLinks = [...document.querySelectorAll(".nav-links a")];
const sections = [...document.querySelectorAll("header[id], section[id]")];

const updateScrollAnimation = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    if (scrollProgress) {
        scrollProgress.style.transform = `scaleX(${progress})`;
    }

    let currentId = "";
    sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - window.innerHeight * 0.38) {
            currentId = section.id;
            section.classList.add("is-passing");
        } else {
            section.classList.remove("is-passing");
        }
    });

    navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
};

window.addEventListener("scroll", updateScrollAnimation, { passive: true });
updateScrollAnimation();

navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        const target = document.querySelector(link.getAttribute("href"));
        if (!target) return;

        event.preventDefault();
        document.body.classList.add("is-transitioning");

        window.setTimeout(() => {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 180);

        window.setTimeout(() => {
            document.body.classList.remove("is-transitioning");
        }, 850);
    });
});
