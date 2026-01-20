const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const TOTAL_FRAMES = 40;
const images = [];
let currentFrameIndex = 0;

// frame path
function getFramePath(index) {
    return `/frames/ezgif-frame-${String(index + 1).padStart(3, "0")}.jpg`;
}

// preload frames
for (let i = 0; i < TOTAL_FRAMES; i++) {
    const img = new Image();
    img.src = getFramePath(i);
    images.push(img);
}

// draw frame
function drawFrame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const img = images[currentFrameIndex];
    if (img && img.complete) {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    }
}

// scroll animation
window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const maxScroll =
        document.body.scrollHeight - window.innerHeight;

    const progress = scrollTop / maxScroll;

    currentFrameIndex = Math.min(
        TOTAL_FRAMES - 1,
        Math.floor(progress * TOTAL_FRAMES)
    );

    requestAnimationFrame(drawFrame);
});

// first frame
images[0].onload = drawFrame;

// resize
window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    drawFrame();
});
