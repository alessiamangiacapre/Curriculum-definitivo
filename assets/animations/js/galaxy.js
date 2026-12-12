(() => {
    const section = document.querySelector(".galaxy-section");
    if (!section) return;

    const canvas = section.querySelector(".galaxy-canvas");
    const context = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width = 0;
    let height = 0;
    let stars = [];
    let dust = [];
    let frame = 0;
    let visible = true;
    let animationId = 0;
    let pointerX = 0;
    let pointerY = 0;

    const random = (min, max) => Math.random() * (max - min) + min;

    function resize() {
        const rect = section.getBoundingClientRect();
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        width = rect.width;
        height = rect.height;
        canvas.width = Math.floor(width * ratio);
        canvas.height = Math.floor(height * ratio);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        context.setTransform(ratio, 0, 0, ratio, 0, 0);
        buildGalaxy();
    }

    function buildGalaxy() {
        stars = [];
        dust = [];
        const count = Math.min(2200, Math.floor(width * height / 180));

        for (let i = 0; i < count; i++) {
            const arm = i % 4;
            const armAngle = arm * (Math.PI * 2 / 4);
            const radius = Math.sqrt(Math.random()) * Math.min(width * 0.46, height * 0.72);
            const spiral = radius * 0.012;
            const spread = (Math.random() - 0.5) * (0.24 + radius / 900);
            const angle = armAngle + spiral + spread;

            stars.push({
                radius,
                angle,
                size: random(0.35, 1.55),
                alpha: random(0.18, 0.9),
                speed: random(0.00008, 0.00022),
                pulse: random(0, Math.PI * 2)
            });
        }

        for (let i = 0; i < 38; i++) {
            dust.push({
                radius: random(20, Math.min(width, height) * 0.38),
                angle: random(0, Math.PI * 2),
                speed: random(0.00005, 0.00016),
                size: random(18, 58),
                alpha: random(0.018, 0.052)
            });
        }
    }

    function drawGalaxy() {
        context.clearRect(0, 0, width, height);

        const cx = width * 0.5 + pointerX * 8;
        const cy = height * 0.52 + pointerY * 8;
        const scaleY = 0.68;
        const rotation = reduceMotion.matches ? 0 : frame * 0.000055;

        context.save();
        context.translate(cx, cy);

        for (const cloud of dust) {
            const angle = cloud.angle + rotation * 0.28;
            const x = Math.cos(angle) * cloud.radius;
            const y = Math.sin(angle) * cloud.radius * scaleY;
            const gradient = context.createRadialGradient(x, y, 0, x, y, cloud.size);
            gradient.addColorStop(0, `rgba(255, 20, 147, ${cloud.alpha})`);
            gradient.addColorStop(0.35, `rgba(217, 0, 114, ${cloud.alpha * 0.45})`);
            gradient.addColorStop(1, "rgba(255, 20, 147, 0)");
            context.fillStyle = gradient;
            context.beginPath();
            context.arc(x, y, cloud.size, 0, Math.PI * 2);
            context.fill();
        }

        for (const star of stars) {
            const angle = star.angle + rotation + frame * star.speed;
            const x = Math.cos(angle) * star.radius;
            const y = Math.sin(angle) * star.radius * scaleY;
            const twinkle = reduceMotion.matches
                ? star.alpha
                : star.alpha * (0.72 + Math.sin(frame * 0.035 + star.pulse) * 0.28);
            const hot = star.radius < 70;

            context.fillStyle = hot
                ? `rgba(255, 225, 242, ${twinkle})`
                : `rgba(255, 20, 147, ${twinkle})`;
            context.beginPath();
            context.arc(x, y, star.size, 0, Math.PI * 2);
            context.fill();
        }

        const core = context.createRadialGradient(0, 0, 0, 0, 0, 76);
        core.addColorStop(0, "rgba(255, 245, 249, 0.92)");
        core.addColorStop(0.12, "rgba(255, 112, 193, 0.72)");
        core.addColorStop(0.42, "rgba(255, 20, 147, 0.22)");
        core.addColorStop(1, "rgba(255, 20, 147, 0)");
        context.fillStyle = core;
        context.beginPath();
        context.arc(0, 0, 76, 0, Math.PI * 2);
        context.fill();

        context.restore();

        frame++;
        if (visible && !reduceMotion.matches) {
            animationId = requestAnimationFrame(drawGalaxy);
        }
    }

    section.addEventListener("pointermove", (event) => {
        const rect = section.getBoundingClientRect();
        pointerX = (event.clientX - rect.left) / rect.width - 0.5;
        pointerY = (event.clientY - rect.top) / rect.height - 0.5;
    });

    section.addEventListener("pointerleave", () => {
        pointerX = 0;
        pointerY = 0;
    });

    const observer = new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
        if (visible) {
            cancelAnimationFrame(animationId);
            drawGalaxy();
        }
    }, { threshold: 0.05 });

    observer.observe(section);
    window.addEventListener("resize", resize, { passive: true });
    resize();
    drawGalaxy();
})();
