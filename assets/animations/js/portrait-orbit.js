(() => {
    const photo = document.querySelector(".hero-photo");
    const image = photo?.querySelector("img");
    if (!photo || !image) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const galaxyCanvas = document.querySelector(".portrait-galaxy-canvas");
    const galaxyContext = galaxyCanvas?.getContext("2d");
    let galaxyWidth = 0;
    let galaxyHeight = 0;
    let galaxyStars = [];
    let galaxyDust = [];
    let galaxyFrame = 0;

    function resizeGalaxy() {
        if (!galaxyCanvas || !galaxyContext) return;
        const rect = galaxyCanvas.getBoundingClientRect();
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        galaxyWidth = rect.width;
        galaxyHeight = rect.height;
        galaxyCanvas.width = Math.floor(galaxyWidth * ratio);
        galaxyCanvas.height = Math.floor(galaxyHeight * ratio);
        galaxyContext.setTransform(ratio, 0, 0, ratio, 0, 0);
        galaxyStars = [];
        galaxyDust = [];

        for (let i = 0; i < 360; i++) {
            const arm = i % 4;
            const radius = Math.sqrt(Math.random()) * galaxyWidth * 0.46;
            galaxyStars.push({
                arm,
                radius,
                angle: arm * (Math.PI * 2 / 4) + radius * 0.052 + (Math.random() - 0.5) * 0.38,
                size: 0.25 + Math.random() * 1.45,
                alpha: 0.2 + Math.random() * 0.8,
                pulse: Math.random() * Math.PI * 2
            });
        }

        for (let i = 0; i < 24; i++) {
            galaxyDust.push({
                radius: Math.random() * galaxyWidth * 0.42,
                angle: Math.random() * Math.PI * 2,
                size: 8 + Math.random() * 22,
                alpha: 0.018 + Math.random() * 0.04
            });
        }
    }

    function drawGalaxy() {
        if (!galaxyContext) return;
        galaxyContext.clearRect(0, 0, galaxyWidth, galaxyHeight);
        const cx = galaxyWidth * 0.5 + currentX * 16;
        const cy = galaxyHeight * 0.5 + currentY * 16;
        const rotation = galaxyFrame * 0.00024;

        for (const cloud of galaxyDust) {
            const angle = cloud.angle + rotation * 0.32;
            const x = cx + Math.cos(angle) * cloud.radius;
            const y = cy + Math.sin(angle) * cloud.radius * 0.76;
            const nebula = galaxyContext.createRadialGradient(x, y, 0, x, y, cloud.size);
            nebula.addColorStop(0, `rgba(255,20,147,${cloud.alpha})`);
            nebula.addColorStop(0.45, `rgba(255,255,255,${cloud.alpha * 0.38})`);
            nebula.addColorStop(1, "rgba(255,20,147,0)");
            galaxyContext.fillStyle = nebula;
            galaxyContext.beginPath();
            galaxyContext.arc(x, y, cloud.size, 0, Math.PI * 2);
            galaxyContext.fill();
        }

        for (const star of galaxyStars) {
            const angle = star.angle + rotation;
            const x = cx + Math.cos(angle) * star.radius;
            const y = cy + Math.sin(angle) * star.radius * 0.72;
            const pulse = 0.72 + Math.sin(galaxyFrame * 0.035 + star.pulse) * 0.28;
            galaxyContext.fillStyle = star.arm === 0
                ? `rgba(255,255,255,${star.alpha * pulse})`
                : `rgba(255,20,147,${star.alpha * pulse})`;
            galaxyContext.beginPath();
            galaxyContext.arc(x, y, star.size, 0, Math.PI * 2);
            galaxyContext.fill();
        }

        const glow = galaxyContext.createRadialGradient(cx, cy, 15, cx, cy, galaxyWidth * 0.46);
        glow.addColorStop(0, "rgba(255,255,255,0)");
        glow.addColorStop(0.62, "rgba(255,20,147,0.025)");
        glow.addColorStop(1, "rgba(255,20,147,0)");
        galaxyContext.fillStyle = glow;
        galaxyContext.beginPath();
        galaxyContext.arc(cx, cy, galaxyWidth * 0.46, 0, Math.PI * 2);
        galaxyContext.fill();

        galaxyFrame++;
        requestAnimationFrame(drawGalaxy);
    }

    photo.addEventListener("mousemove", (event) => {
        const rect = photo.getBoundingClientRect();
        targetX = (event.clientX - rect.left) / rect.width - 0.5;
        targetY = (event.clientY - rect.top) / rect.height - 0.5;
    });

    photo.addEventListener("mouseleave", () => {
        targetX = 0;
        targetY = 0;
    });

    photo.addEventListener("touchmove", (event) => {
        const touch = event.touches[0];
        if (!touch) return;
        const rect = photo.getBoundingClientRect();
        targetX = (touch.clientX - rect.left) / rect.width - 0.5;
        targetY = (touch.clientY - rect.top) / rect.height - 0.5;
    }, { passive: true });

    photo.addEventListener("touchend", () => {
        targetX = 0;
        targetY = 0;
    }, { passive: true });

    window.addEventListener("resize", resizeGalaxy, { passive: true });
    resizeGalaxy();
    drawGalaxy();

    function animatePortrait() {
        currentX += (targetX - currentX) * 0.12;
        currentY += (targetY - currentY) * 0.12;

        photo.style.setProperty("--photo-x", `${currentX * 12}px`);
        photo.style.transform =
            `perspective(900px) rotateY(${currentX * 8 - 3}deg) rotateX(${currentY * -7}deg) translateX(${currentX * 12}px)`;
        image.style.transform =
            `scale(1.78) translate(${-currentX * 7}px, ${-currentY * 7}px)`;

        requestAnimationFrame(animatePortrait);
    }

    animatePortrait();
})();
