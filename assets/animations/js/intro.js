const introElement = document.getElementById("intro");
const introCounter = document.getElementById("intro-counter");

const vortexCanvas = document.createElement("canvas");
vortexCanvas.className = "intro-vortex";
introElement?.appendChild(vortexCanvas);
const vortexContext = vortexCanvas.getContext("2d");

let vortexWidth = 0;
let vortexHeight = 0;
let vortexFrame = 0;
let vortexActive = false;

function resizeVortex() {
    if (!vortexCanvas) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    vortexWidth = window.innerWidth;
    vortexHeight = window.innerHeight;
    vortexCanvas.width = Math.floor(vortexWidth * ratio);
    vortexCanvas.height = Math.floor(vortexHeight * ratio);
    vortexContext.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function drawVortex() {
    if (!vortexActive) return;
    vortexContext.clearRect(0, 0, vortexWidth, vortexHeight);

    const cx = vortexWidth * 0.5;
    const cy = vortexHeight * 0.5;
    const progress = Math.min(1, vortexFrame / 75);

    vortexContext.save();
    vortexContext.translate(cx, cy);
    vortexContext.globalCompositeOperation = "lighter";

    for (let arm = 0; arm < 5; arm++) {
        vortexContext.beginPath();
        for (let i = 0; i <= 150; i++) {
            const t = i / 150;
            const angle = arm * (Math.PI * 2 / 5) +
                t * Math.PI * 8 +
                vortexFrame * 0.08;
            const radius = (1 - t) * Math.max(vortexWidth, vortexHeight) * 0.72 +
                t * 8;
            const x = Math.cos(angle) * radius * (0.72 + progress * 0.28);
            const y = Math.sin(angle) * radius * 0.72;

            if (i === 0) vortexContext.moveTo(x, y);
            else vortexContext.lineTo(x, y);
        }
        vortexContext.strokeStyle = `rgba(255,255,255,${0.12 + progress * 0.62})`;
        vortexContext.lineWidth = 1.2 + progress * 2.5;
        vortexContext.shadowColor = "#ffffff";
        vortexContext.shadowBlur = 8 + progress * 18;
        vortexContext.stroke();
    }

    const core = vortexContext.createRadialGradient(0, 0, 0, 0, 0, 90 + progress * 40);
    core.addColorStop(0, "rgba(255,255,255,1)");
    core.addColorStop(0.18, "rgba(255,255,255,0.78)");
    core.addColorStop(0.55, "rgba(255,255,255,0.12)");
    core.addColorStop(1, "rgba(255,255,255,0)");
    vortexContext.fillStyle = core;
    vortexContext.beginPath();
    vortexContext.arc(0, 0, 130, 0, Math.PI * 2);
    vortexContext.fill();

    vortexContext.restore();
    vortexFrame++;

    if (vortexFrame < 90) {
        requestAnimationFrame(drawVortex);
    }
}

function startVortex() {
    vortexActive = true;
    vortexFrame = 0;
    resizeVortex();
    introElement?.classList.add("is-absorbing");
    drawVortex();
}

window.addEventListener("resize", resizeVortex, { passive: true });
window.addEventListener("DOMContentLoaded", () => {
    if (introElement) {
        introElement.classList.remove("is-hidden", "is-absorbing");
        introElement.style.visibility = "visible";
        introElement.style.opacity = "1";
    }
    window.scrollTo(0, 0);
});

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let progress = 0;
    const counterTimer = window.setInterval(() => {
        progress = Math.min(100, progress + Math.ceil(Math.random() * 9));
        if (introCounter) {
            introCounter.textContent = String(progress).padStart(2, "0");
        }
        if (progress >= 100) {
            window.clearInterval(counterTimer);
        }
    }, 150);
}

window.addEventListener("load", () => {
    window.scrollTo(0, 0);
    window.setTimeout(() => startVortex(), 5200);
    window.setTimeout(() => introElement?.classList.add("is-hidden"), 6500);
});

window.setTimeout(() => {
    startVortex();
    window.setTimeout(() => introElement?.classList.add("is-hidden"), 1200);
}, 7500);
