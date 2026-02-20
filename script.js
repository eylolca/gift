const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let letters = "I LOVE YOU ";
letters = letters.split("");

let fontSize = 20;
let columns = canvas.width / fontSize;

let drops = [];

for (let x = 0; x < columns; x++) {
  drops[x] = 1;
}

function drawMatrix(color) {
  ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = color;
  ctx.font = fontSize + "px monospace";

  for (let i = 0; i < drops.length; i++) {
    let text = letters[Math.floor(Math.random() * letters.length)];
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);

    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975)
      drops[i] = 0;

    drops[i]++;
  }
}

let matrixInterval;

function startMatrix(color) {
  matrixInterval = setInterval(() => drawMatrix(color), 33);
}

function stopMatrix() {
  clearInterval(matrixInterval);
}

const countdownDiv = document.getElementById("countdown");
const heart = document.getElementById("heart");
const finalText = document.getElementById("finalText");

let count = 3;

countdownDiv.style.display = "block";

let countdownInterval = setInterval(() => {
  countdownDiv.innerText = count;
  count--;

  if (count < 0) {
    clearInterval(countdownInterval);
    countdownDiv.style.display = "none";
    startMatrix("pink");

    setTimeout(() => {
      heart.style.display = "block";
    }, 3000);

    setTimeout(() => {
      finalText.style.display = "block";
    }, 6000);

  }
}, 1000);