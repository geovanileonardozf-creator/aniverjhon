const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let heartsArray = [];
const message = "Feliz Aniversário Príncipe";
const fontSize = 40;

// Escreve o texto como base para capturar pixels
ctx.font = `bold ${fontSize}px Arial`;
ctx.textAlign = 'center';
ctx.fillStyle = 'white';
ctx.fillText(message, canvas.width / 2, canvas.height / 2);
const textCoordinates = ctx.getImageData(0, 0, canvas.width, canvas.height);

// Partículas para formar o texto
class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = 2;
    this.baseX = x;
    this.baseY = y;
    this.color = Math.random() > 0.5 ? "#b19cd9" : "#ffef6f"; // roxo ou amarelo
  }

  draw() {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.closePath();
    ctx.fill();
  }

  update() {
    this.draw();
  }
}

// Corações animados no fundo
class Heart {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height + Math.random() * 100;
    this.size = Math.random() * 8 + 4;
    this.speed = Math.random() * 1 + 0.5;
    this.opacity = Math.random() * 0.5 + 0.3;
  }

  draw() {
    ctx.fillStyle = `rgba(255, 0, 150, ${this.opacity})`;
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.bezierCurveTo(this.x + this.size / 2, this.y - this.size,
                      this.x + this.size * 2, this.y - this.size / 2,
                      this.x, this.y + this.size);
    ctx.bezierCurveTo(this.x - this.size * 2, this.y - this.size / 2,
                      this.x - this.size / 2, this.y - this.size,
                      this.x, this.y);
    ctx.fill();
  }

  update() {
    this.y -= this.speed;
    if (this.y < -10) {
      this.y = canvas.height + Math.random() * 100;
      this.x = Math.random() * canvas.width;
    }
    this.draw();
  }
}

let particlesArray = [];

function init() {
  particlesArray = [];
  for (let y = 0; y < textCoordinates.height; y += 3) {
    for (let x = 0; x < textCoordinates.width; x += 3) {
      const index = (y * 4 * textCoordinates.width) + (x * 4);
      if (textCoordinates.data[index + 3] > 128) {
        let positionX = x;
        let positionY = y;
        particlesArray.push(new Particle(positionX, positionY));
      }
    }
  }

  // cria corações
  for (let i = 0; i < 40; i++) {
    heartsArray.push(new Heart());
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  heartsArray.forEach(heart => heart.update());
  particlesArray.forEach(p => p.update());

  requestAnimationFrame(animate);
}

init();
animate();
