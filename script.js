let noClicks = 0;
const MAX_NO = 50;
let heartsInterval = null;

const textosNo = [
  "¿Tú me amas, amur? 🥺❤️",
  "Ouuu ¿en serio amur?",
  "Dale no te hagas la difícil",
  "Amuuuuur daleeee",
  "Cariñoooo ¿en seriooooo?????",
  "Naaaa se que mientes",
  "Igual me vale verga",
  "Ooooooo amuuuuuuur ¿así me vas a hacer de feo???",
  "Cariño plis amame sin vos no puedo",
  "Bb pliiiiis me estoy cansando",
  "Amorcini po fi",
  "Mieeeee ¿así me vas a hacer calajo?",
  "Ushhh cagate",
  "Apretas no una vez más y cagas",
  "CAGASTE",
  "Presiona si pliiiiis",
  "Amorcitoooooo mii cabeza no funca",
  "Puuuu hecho aca el cerebro me rindo",
  "Amur ya no aguanto más plis",
  "¿De verdad no me amas? 😭",
  "No puede ser... ¿o sí? 🥺",
  "Amuuuur no me hagas sufrir",
  "Dale amorcito solo un sí",
  "Te extraño tanto...",
  "Sin ti no soy nada bb",
  "Porfi porfi porfiiii",
  "Última chance amur",
  "No me dejes con el corazón roto 😢",
  "Apretaste muchas veces no... ¿segura?",
  "Ya van 30... ¿sigues en no? 😔",
  "Amuuuuur plis no seas mala",
  "Te amo tanto que duele...",
  "Un sí y soy el hombre más feliz",
  "Dale mi vida solo un sí",
  "No aguanto más este sufrimiento",
  "Amorcitoooo di que sí",
  "Ya casi me rindo...",
  "Pero no quiero rendirme sin ti",
  "Por última vez... ¿me amas?",
  "No puede ser que digas no 40 veces 😭",
  "Amuuuur eres mi todo",
  "Sin tu sí no puedo seguir",
  "Plis plis plis amor",
  "Ya casi 50... ¿de verdad?",
  "Cariño no me hagas esto",
  "Te amo infinito...",
  "Solo falta un sí",
  "Último intento amur",
  "Si apretas no otra vez... CAGASTE DE VERDAD",
  "PRESIONA SÍ PLIS AMUUUUR"
];

function startExperience() {
  const music = document.getElementById('bgMusic');
  if (music) {
    music.volume = 0.4;
    music.play().then(() => {
      console.log("¡Música reproducida con éxito!");
    }).catch(e => {
      console.error("Error al reproducir música:", e);
      setTimeout(() => music.play(), 300);
    });
  }

  document.getElementById('start').classList.remove('active');
  document.getElementById('intro').classList.add('active');
}

function nextSection(current, next) {
  document.getElementById(current).classList.remove('active');
  document.getElementById(next).classList.add('active');
  if (next === 'final') {
    actualizarContador();
  }
}

document.getElementById('noBtn').addEventListener('click', () => {
  noClicks++;
  
  if (noClicks >= MAX_NO) {
    document.getElementById('noBtn').style.display = 'none';
    document.getElementById('pregunta-texto').textContent = "CAGASTE DE VERDAD... pero igual te amo 😭💍";
    return;
  }

  document.getElementById('pregunta-texto').textContent = textosNo[noClicks] || "Ya no sé qué decirte amur... 😭";

  // Achica más agresivo + rotación para que se vea dinámico
  const size = Math.max(1 - (noClicks * 0.085), 0.12);
  document.getElementById('noBtn').style.transform = `scale(${size}) rotate(${noClicks * 15}deg)`;

  // Movimiento más amplio desde el primer clic
  const maxX = window.innerWidth < 768 ? 80 : 90;
  const maxY = window.innerHeight < 768 ? 70 : 80;
  const randomX = Math.random() * maxX + 5;
  const randomY = Math.random() * maxY + 10;
  
  document.getElementById('noBtn').style.left = randomX + 'vw';
  document.getElementById('noBtn').style.top  = randomY + 'vh';
  document.getElementById('noBtn').style.position = 'fixed';
});

document.getElementById('yesBtn').addEventListener('click', () => {
  document.getElementById('sabias').style.display = 'block';
  const scale = 1 + noClicks * 0.1;
  document.getElementById('yesBtn').style.transform = `scale(${scale})`;
  document.getElementById('noBtn').style.display = 'none';
  createConfetti();
  setTimeout(() => nextSection('question', 'carta-section'), 2000);
});

function pullRibbon() {
  document.querySelector('.ribbon').style.display = 'none';
  document.querySelector('.ribbon-text').style.display = 'none'; // desaparece también el texto
  document.querySelector('.letter').style.transform = 'scale(1) translateY(0)';
  document.getElementById('carta-texto').style.display = 'block';
  document.getElementById('toGallery').style.display = 'block';
}

function createConfetti() {
  for (let i = 0; i < 150; i++) {
    let conf = document.createElement('div');
    conf.style.position = 'fixed';
    conf.style.width = '12px';
    conf.style.height = '12px';
    conf.style.background = ['#ff0','#f0f','#0ff','#f00'][Math.floor(Math.random()*4)];
    conf.style.left = Math.random()*100 + 'vw';
    conf.style.top = '-20px';
    conf.style.borderRadius = '50%';
    conf.style.animation = `fall ${Math.random()*3 + 3}s linear`;
    document.body.appendChild(conf);
    setTimeout(() => conf.remove(), 6000);
  }
}

if (!document.querySelector('#confettiStyle')) {
  const style = document.createElement('style');
  style.id = 'confettiStyle';
  style.innerHTML = `@keyframes fall { to {transform:translateY(100vh) rotate(720deg);} }`;
  document.head.appendChild(style);
}

function createHeartsExplosion() {
  for (let i = 0; i < 60; i++) {
    let h = document.createElement('div');
    h.className = 'float-heart';
    h.innerHTML = '❤️';
    h.style.left = Math.random()*100 + 'vw';
    h.style.animationDuration = (Math.random()*6 + 6) + 's';
    document.getElementById('hearts-container').appendChild(h);
    setTimeout(() => h.remove(), 12000);
  }
}

function createBackgroundHeart() {
  let h = document.createElement('div');
  h.className = 'float-heart';
  h.innerHTML = ['❤️','💕','💖'][Math.floor(Math.random()*3)];
  h.style.left = Math.random()*100 + 'vw';
  h.style.fontSize = (Math.random()*1.5 + 1.5) + 'em';
  h.style.animationDuration = (Math.random()*10 + 10) + 's';
  document.getElementById('hearts-container').appendChild(h);
  setTimeout(() => h.remove(), 20000);
}

heartsInterval = setInterval(createBackgroundHeart, 800);

// Contador
function actualizarContador() {
  const fechaInicio = new Date('2025-10-11T00:00:00');
  const ahora = new Date();
  const diferencia = ahora - fechaInicio;

  const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));

  document.getElementById('dias').textContent = dias;
  document.getElementById('horas').textContent = horas;
  document.getElementById('minutos').textContent = minutos;
}

setInterval(actualizarContador, 60000);

// Iniciar
document.getElementById('start').classList.add('active');