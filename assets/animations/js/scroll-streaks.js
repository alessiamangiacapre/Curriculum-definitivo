(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    const field = document.createElement("div");
    field.className = "scroll-streak-field";
    document.body.appendChild(field);

    const distortion = document.createElement("div");
    distortion.className = "scroll-distortion";
    document.body.appendChild(distortion);

    const streaks = [];
    for (let i = 0; i < 9; i++) {
        const streak = document.createElement("div");
        streak.className = "scroll-streak";
        streak.style.top = `${8 + i * 10.5}%`;
        streak.style.animationDelay = `${i * 18}ms`;
        field.appendChild(streak);
        streaks.push(streak);
    }

    let timer = 0;
    let lastScroll = window.scrollY;

    window.addEventListener("scroll", () => {
        const current = window.scrollY;
        if (Math.abs(current - lastScroll) < 18) return;
        lastScroll = current;

        window.clearTimeout(timer);
        streaks.forEach((streak) => {
            streak.classList.remove("is-active");
            void streak.offsetWidth;
            streak.classList.add("is-active");
        });

        distortion.classList.remove("is-active");
        void distortion.offsetWidth;
        distortion.classList.add("is-active");

        timer = window.setTimeout(() => {
            streaks.forEach((streak) => streak.classList.remove("is-active"));
            distortion.classList.remove("is-active");
        }, 1000);
    }, { passive: true });
})();
