const canvas = document.getElementById('canvas');
const colorInput = document.getElementById('color');
const sizeInput = document.getElementById('size');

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
ctx.lineCap = 'round';

canvas.addEventListener('mousedown', event => {
    lastClicked = { x: event.offsetX, y: event.offsetY };

    ctx.strokeStyle = colorInput.value;
    ctx.lineWidth = sizeInput.value;
    ctx.beginPath();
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




