const canvas = document.getElementById("c");
const ctx = canvas.getContext("2d");

let tool = "line"; // default tool
let shapes = [];
let startX, startY;
let isDrawing = false;

function setTool(t) {
  tool = t;
  console.log("Selected tool:", tool);
}

canvas.addEventListener("mousedown", (e) => {
  isDrawing = true;
  startX = e.offsetX;
  startY = e.offsetY;
});

canvas.addEventListener("mousemove", (e) => {
  if (!isDrawing) return;
  let currentX = e.offsetX;
  let currentY = e.offsetY;

  // Clear and redraw existing shapes
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawAllShapes();

  // Draw preview
  drawShape(tool, startX, startY, currentX, currentY, true);
});

canvas.addEventListener("mouseup", (e) => {
  if (!isDrawing) return;
  isDrawing = false;
  let endX = e.offsetX;
  let endY = e.offsetY;

  // Save finalized shape
  shapes.push({ type: tool, x1: startX, y1: startY, x2: endX, y2: endY });
  drawAllShapes();
});

function drawShape(type, x1, y1, x2, y2, preview = false) {
  ctx.beginPath();
  if (type === "line") {
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
  } else if (type === "rect") {
    ctx.rect(x1, y1, x2 - x1, y2 - y1);
  } else if (type === "circle") {
    let radius = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
    ctx.arc(x1, y1, radius, 0, Math.PI * 2);
  }
  ctx.strokeStyle = preview ? "blue" : "black"; // preview is blue
  ctx.stroke();
}

function drawAllShapes() {
  for (let s of shapes) {
    drawShape(s.type, s.x1, s.y1, s.x2, s.y2);
  }
}
