(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    const mask = document.createElement("div");
    mask.className = "cinematic-scroll-mask";
    document.body.appendChild(mask);

    const orbit = document.createElement("div");
    orbit.className = "cinematic-orbit-line";
    document.body.appendChild(orbit);

    let scrollTimer = 0;
    let lastSection = "";
    let isAnimating = false;

    function launchScrollEffect(section) {
        if (isAnimating || !section) return;
        isAnimating = true;

        const rect = section.getBoundingClientRect();
        const x = Math.max(15, Math.min(85, ((window.innerWidth / 2) / window.innerWidth) * 100));
        const y = rect.top < 0 ? 50 : 35;

        mask.style.setProperty("--mask-x", `${x}%`);
        mask.style.setProperty("--mask-y", `${y}%`);
        orbit.style.setProperty("--orbit-x", `${x}%`);
        orbit.style.setProperty("--orbit-y", `${y}%`);

        mask.classList.remove("is-active");
        orbit.classList.remove("is-active");
        void mask.offsetWidth;
        mask.classList.add("is-active");
        orbit.classList.add("is-active");

        const cards = [...section.querySelectorAll(".card")];
        cards.forEach((card, index) => {
            card.animate(
                [
                    { opacity: 0.55, transform: "translateY(20px) scale(0.97)", filter: "blur(5px)" },
                    { opacity: 1, transform: "translateY(0) scale(1)", filter: "blur(0)" }
                ],
                {
                    duration: 700,
                    delay: index * 70,
                    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
                    fill: "both"
                }
            );
        });

        const headings = section.querySelectorAll("h2");
        headings.forEach((heading) => {
            heading.classList.remove("cinematic-text-shutter");
            void heading.offsetWidth;
            heading.classList.add("cinematic-text-shutter");
            heading.classList.remove("is-flashing");
            void heading.offsetWidth;
            heading.classList.add("is-flashing");
        });

        window.setTimeout(() => {
            isAnimating = false;
            mask.classList.remove("is-active");
            orbit.classList.remove("is-active");
        }, 1250);
    }

    window.addEventListener("scroll", () => {
        window.clearTimeout(scrollTimer);
        scrollTimer = window.setTimeout(() => {
            let current = null;
            document.querySelectorAll("header.hero, section:not(.galaxy-section)").forEach((section) => {
                const rect = section.getBoundingClientRect();
                if (rect.top <= window.innerHeight * 0.38 && rect.bottom >= window.innerHeight * 0.25) {
                    current = section;
                }
            });

            if (current && current.id !== lastSection) {
                lastSection = current.id || current.tagName;
                launchScrollEffect(current);
            }
        }, 180);
    }, { passive: true });

    document.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("click", () => {
            const target = document.querySelector(link.getAttribute("href"));
            window.setTimeout(() => launchScrollEffect(target), 520);
        });
    });
})();
