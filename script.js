
const messages = [
  "Wishing you a day full of love and smiles 💖",
  "May your birthday be as special as you ✨",
  "Another year older, another year more amazing 🌟",
  "May all your dreams come true 🎂",
  "Smile MeMe, today is your day 😄",
  "Sending you happiness and joy 💕",
  "Celebrate big, you deserve it 🎉",
  "May your heart be full of laughter 💫",
  "Best wishes for an unforgettable year 🎈",
  "Keep shining and being wonderful 🌸",
  "Cheers to more beautiful memories 🥳",
  "Let the happiness begin 🎊"
];

let index = 0;
const msg = document.getElementById("message");

function changeMessage() {
  msg.textContent = messages[index];
  index = (index + 1) % messages.length;
}

changeMessage();
setInterval(changeMessage, 3000);

// Confetti animation
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

let confetti = Array.from({length: 180}, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  r: Math.random() * 6 + 2,
  d: Math.random() * 4 + 1
}));

function draw() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle = "rgba(255,255,255,0.8)";
  confetti.forEach(c => {
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fill();
  });
  update();
}

function update() {
  confetti.forEach(c => {
    c.y += c.d;
    if (c.y > canvas.height) {
      c.y = -10;
      c.x = Math.random() * canvas.width;
    }
  });
}

setInterval(draw, 30);
