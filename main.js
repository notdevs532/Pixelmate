
let isDrawing = false;
let currentColor = "#ff2d95";

const canvas = document.getElementById("pixelArea");

for (let i = 0; i < 256; i++) {

    const pixel = document.createElement("div");

    pixel.classList.add("pixel");

    canvas.appendChild(pixel);

    pixel.addEventListener("pointerdown", () => {
        isDrawing = true;
        pixel.style.backgroundColor = currentColor;
    });

    pixel.addEventListener("pointerenter", () => {
        if (isDrawing) {
            pixel.style.backgroundColor = currentColor;
        }
    });

}

document.addEventListener("pointerup", () => {
    isDrawing = false;
});

