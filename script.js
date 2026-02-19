// ===============================
// FLUID COLOR SPLASH EFFECT (FIXED)
// ===============================

const canvas = document.getElementById("fluid-canvas");
const ctx = canvas.getContext("2d"); // ✅ ONLY 2D CONTEXT

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let splashes = [];

// Track mouse movement
window.addEventListener("mousemove", (e) => {
    splashes.push({
        x: e.clientX,
        y: e.clientY,
        radius: 0,
        alpha: 0.6,
        hue: Math.random() * 360
    });
});

// Draw a single splash
function drawSplash(splash) {
    const gradient = ctx.createRadialGradient(
        splash.x,
        splash.y,
        0,
        splash.x,
        splash.y,
        splash.radius
    );

    gradient.addColorStop(0, `hsla(${splash.hue}, 100%, 60%, ${splash.alpha})`);
    gradient.addColorStop(1, `hsla(${splash.hue}, 100%, 60%, 0)`);

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(splash.x, splash.y, splash.radius, 0, Math.PI * 2);
    ctx.fill();
}

// Animation loop
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    splashes = splashes.filter((splash) => {
        splash.radius += 6;
        splash.alpha -= 0.015;

        drawSplash(splash);
        return splash.alpha > 0;
    });

    requestAnimationFrame(animate);
}

animate();
