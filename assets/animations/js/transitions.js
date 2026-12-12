(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    const curtain = document.createElement("div");
    curtain.className = "section-transition-curtain";
    document.body.appendChild(curtain);

    const flare = document.createElement("div");
    flare.className = "section-transition-flare";
    document.body.appendChild(flare);

    const triggerTransition = () => {
        curtain.classList.remove("is-active");
        flare.classList.remove("is-active");
        void curtain.offsetWidth;
        curtain.classList.add("is-active");
        flare.classList.add("is-active");
    };

    const sections = [...document.querySelectorAll("header.hero, section:not(.galaxy-section)")];
    let lastSection = null;
    let navigationTimer = 0;

    const enterObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const section = entry.target;
            if (section === lastSection) return;

            lastSection = section;
            section.classList.remove("section-entering");
            void section.offsetWidth;
            section.classList.add("section-entering");

            const header = section.querySelector(".section-header");
            if (header) {
                header.classList.remove("enter-title");
                header.querySelector(".section-line")?.classList.remove("enter-line");
                void header.offsetWidth;
                header.classList.add("enter-title");
                header.querySelector(".section-line")?.classList.add("enter-line");
            }

            section.querySelectorAll(".card").forEach((card, index) => {
                card.classList.remove("enter-from-left", "enter-from-right", "enter-scale");
                const mode = index % 3 === 0
                    ? "enter-from-left"
                    : index % 3 === 1
                        ? "enter-from-right"
                        : "enter-scale";
                card.classList.add(mode);
                card.style.animationDelay = `${Math.min(index * 55, 330)}ms`;
            });
        });
    }, { threshold: 0.16, rootMargin: "-5% 0px -10% 0px" });

    sections.forEach((section) => enterObserver.observe(section));

    document.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("click", () => {
            window.clearTimeout(navigationTimer);
            triggerTransition();
            navigationTimer = window.setTimeout(() => {
                curtain.classList.remove("is-active");
                flare.classList.remove("is-active");
            }, 1200);
        });
    });

    const revealTargets = document.querySelectorAll(
        ".badge, .hero-subtitle, .contact-grid, .skills-tags, .lang-card"
    );
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.remove("reveal-pending");
                entry.target.classList.add("is-entered");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealTargets.forEach((target) => {
        target.classList.add("reveal-pending");
        revealObserver.observe(target);
    });
})();
