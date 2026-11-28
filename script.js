const canvas = document.getElementById('canvas');
const colorInput = document.getElementById('color');
const sizeInput = document.getElementById('size');
const drawButton = document.getElementById('draw-btn');
const eraseButton = document.getElementById('erase-btn');
const clearButton = document.getElementById('clear-btn');
const undoButton = document.getElementById('undo-btn');
const stampButton = document.getElementById('stamp-btn');

canvas.width = 500;
canvas.height = 500;

const ctx = canvas.getContext('2d');

function drawLine(from, to) {
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
}

function saveCanvas() {
    historyOfCanvas.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
}

function clearCanvas() {
    saveCanvas();
    ctx.clearRect(0, 0, 500, 500);
}

function undo() {
    if (historyOfCanvas.length > 0) {
        const image = historyOfCanvas.pop()
        ctx.putImageData(image, 0, 0);
    }
}

function stamp(p) {
    ctx.fillStyle = colorInput.value;
    ctx.globalCompositeOperation = 'source-over';

    ctx.beginPath();
    // ctx.arc(p.x, p.y, 25, 0, Math.PI * 2); - circle
    ctx.moveTo(p.x, p.y - 15); // triangle
    ctx.lineTo(p.x + 15, p.y + 10);
    ctx.lineTo(p.x - 15, p.y + 10);
    ctx.closePath();
    ctx.fill();
}

let lastClicked = null;
let mode = 'draw';
ctx.lineCap = 'round';
const historyOfCanvas = [];

canvas.addEventListener('mousedown', event => {
    saveCanvas();
    if (mode === 'stamp') {
        stamp({x: event.offsetX, y: event.offsetY});
        return;
    }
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

undoButton.addEventListener('click', () => {
    undo();
});

stampButton.addEventListener('click', () => {
    mode = 'stamp';
});







