const canvas = document.getElementById('canvas');
const colorInput = document.getElementById('color');
const sizeInput = document.getElementById('size');
const drawButton = document.getElementById('draw-btn');
const eraseButton = document.getElementById('erase-btn');
const clearButton = document.getElementById('clear-btn');
const undoButton = document.getElementById('undo-btn');

canvas.width = 500;
canvas.height = 500;

const ctx = canvas.getContext('2d');

function drawLine(from, to) {
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
}

function clearCanvas() {
    ctx.clearRect(0, 0, 500, 500);
}

let lastClicked = null;
let mode = 'draw';
ctx.lineCap = 'round';

canvas.addEventListener('mousedown', event => {
    lastClicked = { x: event.offsetX, y: event.offsetY };

    ctx.strokeStyle = colorInput.value;
    ctx.lineWidth = sizeInput.value;
    ctx.beginPath();

    if (mode === 'erase') {
        ctx.globalCompositeOperation = 'destination-out';
    }
    else {
        ctx.globalCompositeOperation = 'source-over';
    }
});

canvas.addEventListener('mousemove', event => {
    if (!lastClicked) {
        return;
    }

    const curClicked = { x: event.offsetX, y: event.offsetY }
    drawLine(lastClicked, curClicked);
    lastClicked = curClicked;
});

canvas.addEventListener('mouseup', () => {
    lastClicked = null;
});

canvas.addEventListener('mouseleave', () => {
    lastClicked = null;
});

drawButton.addEventListener('click', () => {
    mode = 'draw';
});

eraseButton.addEventListener('click', () => {
    mode = 'erase';
});

clearButton.addEventListener('click', () => {
    clearCanvas();
});






