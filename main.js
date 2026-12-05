let currentGridSize = 16;

let undoStack = [];
let redosStack = [];
let isDrawing = false;
let currentColor = "#ff2d95";

const canvas = document.getElementById("pixelArea");

function createGrid(size) {
    currentGridSize = size;
    undoStack = [];
    redosStack = [];
    canvas.innerHTML ="";
    canvas.style.setProperty("--grid-size",size);

for (let i = 0; i < size * size; i++) {

    const pixel = document.createElement("div");

    pixel.classList.add("pixel");

    canvas.appendChild(pixel);

    pixel.addEventListener("pointerdown", () => {
        redosStack = [];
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


}

document.addEventListener("pointerup", () => {
    isDrawing = false;
});

createGrid(16);

const gridSize = document.getElementById("gridSize");

gridSize.addEventListener("change",() =>{
    const  size =Number(gridSize.value);
       createGrid(size);

});

const colors =[
        "#ff2d95",
   "#FF1744",
"#E91E63",
"#FF69B4",
"#F48FB1",
"#C2185B",
"#FF8A80",

"#FF5722",
"#FF9800",
"#FFC107",
"#FFEB3B",
"#FFD54F",
"#FBC02D",

"#8BC34A",
"#4CAF50",
"#00C853",
"#009688",
"#A5D6A7",
"#2E7D32",

"#03A9F4",
"#2196F3",
"#1565C0",
"#00BCD4",
"#80DEEA",
"#0D47A1",

"#9C27B0",
"#673AB7",
"#7E57C2",
"#CE93D8",
"#E040FB",
"#512DA8",

"#795548",
"#A1887F",
"#9E9E9E",
"#607D8B",
"#424242",
"#F5F5F5"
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
    redosStack = [];
    saveState();
    const pixels = document.querySelectorAll(".pixel");

    pixels.forEach((pixel) =>{
        pixel.style.backgroundColor = "white";
    });

    });


    const download = document.getElementById("download");
    download.addEventListener("click", () => {
        const canvas = document.createElement("canvas");

    canvas.width = currentGridSize * 20;
    canvas.height = currentGridSize *  20;

    const ctx = canvas.getContext("2d");
    const pixels = document.querySelectorAll(".pixel");
        
    pixels.forEach((pixel, index) => {
        const x = (index % currentGridSize) * 20;
        const y = Math.floor(index / currentGridSize) * 20;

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

        const pixels = document.querySelectorAll(".pixel");

        const currentState = [];

        pixels.forEach((pixel) => {
             currentState.push(pixel.style.backgroundColor);
        });

        redosStack.push(currentState);

        const previousState = undoStack.pop();

        pixels.forEach((pixel, index) => {
            pixel.style.backgroundColor = previousState[index];
        });
    });

    const redo = document.getElementById("redo");
    redo.addEventListener("click",() => {

        if(redosStack.length === 0) return;

        const pixels = document.querySelectorAll(".pixel");

        const currentState = [];

        pixels.forEach((pixel) => {
            currentState.push(pixel.style.backgroundColor);
        });

        undoStack.push(currentState);

        const nextState = redosStack.pop();

         pixels.forEach((pixel, index) => {
        pixel.style.backgroundColor = nextState[index];
    });
    });
    
    const customColors = document.getElementById("customColors");

    customColors.addEventListener("input", () => {
        currentColor = customColors.value;
    });

    const save = document.getElementById("save");
    save.addEventListener("click", () => {

        const pixels = document.querySelectorAll(".pixel")
        const artwork =[];

        pixels.forEach((pixel) => {
            artwork.push(pixel.style.backgroundColor);
        });

        const saveData = {
            size: currentGridSize,
            pixels:artwork
        };

        localStorage.setItem("savedArtwork",  JSON.stringify(artwork));

        alert("Artwork saved successfully!");
    });

    const savedArtwork = localStorage.getItem("saveData");

    if(savedArtwork) {
        const data =JSON.parse(savedArtwork);

        const size = Array.isArray(data)? 16 : data.size;
    const savedPixels = Array.isArray(data) ? data : data.pixels;

        createGrid(data.size);

        const pixels = document.querySelectorAll(".pixel");

        pixels.forEach((pixel,index) => {
            pixel.style.backgroundColor = savedPixels[index];
        });
        gridSize.value = size;
    }