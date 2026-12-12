const dot = document.getElementById("cursor-dot");
const ring = document.getElementById("cursor-ring");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

if (finePointer.matches) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    window.addEventListener("mousemove", (event) => {
        mouseX = event.clientX;
        mouseY = event.clientY;
        if (dot) {
            dot.style.left = `${mouseX}px`;
            dot.style.top = `${mouseY}px`;
        }
    }, { passive: true });

    const animateCursor = () => {
        ringX += (mouseX - ringX) * 0.14;
        ringY += (mouseY - ringY) * 0.14;
        if (ring) {
            ring.style.left = `${ringX}px`;
            ring.style.top = `${ringY}px`;
        }
        requestAnimationFrame(animateCursor);
    };
    animateCursor();

    document.querySelectorAll("a, .card, .skill-tag, .contact-item").forEach((element) => {
        element.addEventListener("mouseenter", () => ring?.classList.add("is-active"));
        element.addEventListener("mouseleave", () => ring?.classList.remove("is-active"));
    });

    window.addEventListener("mousedown", () => ring?.classList.add("is-pressed"));
    window.addEventListener("mouseup", () => ring?.classList.remove("is-pressed"));

    document.querySelectorAll("a, .skill-tag").forEach((element) => {
        element.addEventListener("mousemove", (event) => {
            const rect = element.getBoundingClientRect();
            const x = event.clientX - rect.left - rect.width / 2;
            const y = event.clientY - rect.top - rect.height / 2;
            element.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
        });
        element.addEventListener("mouseleave", () => {
            element.style.transform = "";
        });
    });
}

if (!finePointer.matches) {
    let touchX = window.innerWidth / 2;
    let touchY = window.innerHeight / 2;
    let touchRingX = touchX;
    let touchRingY = touchY;

    window.addEventListener("touchmove", (event) => {
        const touch = event.touches[0];
        if (!touch) return;
        touchX = touch.clientX;
        touchY = touch.clientY;
        if (dot) {
            dot.style.left = `${touchX}px`;
            dot.style.top = `${touchY}px`;
        }
    }, { passive: true });

    const animateTouchCursor = () => {
        touchRingX += (touchX - touchRingX) * 0.14;
        touchRingY += (touchY - touchRingY) * 0.14;
        if (ring) {
            ring.style.left = `${touchRingX}px`;
            ring.style.top = `${touchRingY}px`;
        }
        requestAnimationFrame(animateTouchCursor);
    };
    animateTouchCursor();
}
