let undoStack = [];
let isDrawing = false;
let currentColor = "#ff2d95";

const canvas = document.getElementById("pixelArea");

for (let i = 0; i < 256; i++) {

    const pixel = document.createElement("div");

    pixel.classList.add("pixel");

    canvas.appendChild(pixel);

    pixel.addEventListener("pointerdown", () => {
          saveState();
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

const colors =[
        "#ff2d95",
    "#ff5757",
    "#ffae42",
    "#ffe45e",
    "#65e63d",
    "#35c9a5",
    "#45a3ff",
    "#9565ff",
    "#ffffff",
    "#000000"
];

const colorContainer = document.getElementById("colors");
colors.forEach((color) => {
    const colorBox = document.createElement("button");

    colorBox.style.backgroundColor = color;
    colorBox.classList.add("color-box");

    colorBox.addEventListener("click", () => {
        currentColor = color;

         document.querySelectorAll(".color-box").forEach((box) => {
            box.classList.remove("active");
        });
        colorBox.classList.add("active");

        });
      colorContainer.appendChild(colorBox);

      const firstColor = document.querySelector(".color-box");

      if (firstColor) {
        firstColor.classList.add("active");

      }  

        });

const brush = document.getElementById("brush");
const eraser = document.getElementById("eraser");
const clear = document.getElementById("clear");

brush.addEventListener("click", () => {
     currentColor = "#ff2d95";

     brush.classList.add("active");
    eraser.classList.remove("active");
});

eraser.addEventListener("click", () =>{
    currentColor = "white";
    eraser.classList.add("active");
    brush.classList.remove("active");
});

brush.classList.add("active");


clear.addEventListener("click", () => {
    saveState();
    const pixels = document.querySelectorAll(".pixel");

    pixels.forEach((pixel) =>{
        pixel.style.backgroundColor = "white";
    });

    });


    const download = document.getElementById("download");
    download.addEventListener("click", () => {
        const canvas = document.createElement("canvas");

    canvas.width = 320;
    canvas.height = 320;

    const ctx = canvas.getContext("2d");
    const pixels = document.querySelectorAll(".pixel");
        
    pixels.forEach((pixel, index) => {
        const x = (index % 16) * 20;
        const y = Math.floor(index / 16) * 20;

        const color = getComputedStyle(pixel).backgroundColor;
        ctx.fillStyle = color;
        ctx.fillRect(x, y, 20, 20);
           });

           const link = document.createElement("a");

           link.download = "poxel-art.png";
           link.href = canvas.toDataURL("image/png");

           link.click();

        });

    
    function saveState() {
        const pixels = document.querySelectorAll(".pixel");
        const state = [];
        pixels.forEach((pixel) => {
            state.push(pixel.style.backgroundColor);

        });

        undoStack.push(state);
    }

    const undo = document.getElementById("undo");
    undo.addEventListener(("click"), () => {
        if(undoStack.length === 0) return;

        const previousState = undoStack.pop();

        const pixels = document.querySelectorAll(".pixel");

        pixels.forEach((pixel, index) => {
            pixel.style.backgroundColor = previousState[index];
        })
    })