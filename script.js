const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let mode = "A";
let A = [];
let B = [];

function setMode(m) {
  mode = m;
}

canvas.addEventListener("click", (e) => {
  const rect = canvas.getBoundingClientRect();

  const point = {
    x: e.clientX - rect.left,
    y: e.clientY - rect.top
  };

  if (mode === "A") A.push(point);
  if (mode === "B") B.push(point);

  draw();
});

function lerp(a, b, t) {
  return a * (1 - t) + b * t;
}

function interpolate(t) {
  if (A.length === 0 || B.length === 0) return [];

  let n = Math.min(A.length, B.length);
  let result = [];

  for (let i = 0; i < n; i++) {
    result.push({
      x: lerp(A[i].x, B[i].x, t),
      y: lerp(A[i].y, B[i].y, t)
    });
  }

  return result;
}

function drawShape(shape, color) {
  if (shape.length < 2) return;

  ctx.strokeStyle = color;
  ctx.beginPath();
  ctx.moveTo(shape[0].x, shape[0].y);

  for (let i = 1; i < shape.length; i++) {
    ctx.lineTo(shape[i].x, shape[i].y);
  }

  ctx.closePath();
  ctx.stroke();
}

function drawPoints(shape, color) {
  ctx.fillStyle = color;

  shape.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
    ctx.fill();
  });
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const t = parseFloat(document.getElementById("slider").value);
  const mid = interpolate(t);

  // Draw shapes
  drawShape(A, "blue");
  drawShape(B, "red");
  drawShape(mid, "green");

  // Draw points (this is the new part)
  drawPoints(A, "blue");
  drawPoints(B, "red");
  drawPoints(mid, "green");
}

document.getElementById("slider").addEventListener("input", draw);

function resetAll() {
  A = [];
  B = [];
  draw();
}