
/* =========================================
   CACHACA - NUESTRA HISTORIA
   Experiencia romántica interactiva
========================================= */


/* 1. PANTALLA DE BIENVENIDA */

window.addEventListener('load', () => {
  const loader = document.getElementById('page-loader');

  setTimeout(() => {
    loader.classList.add('loaded');
  }, 1000);
});


/* 2. ANIMACIONES AL DESPLAZARSE */

const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {

  entries.forEach((entry) => {

    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }

  });

}, {
  threshold: 0.12,
  rootMargin: '0px 0px -35px 0px'
});

revealElements.forEach((element) => {
  revealObserver.observe(element);
});


/* 3. BARRA DE PROGRESO */

const progressBar = document.getElementById('reading-progress');

function updateProgress() {

  const scrollTop = window.scrollY;

  const documentHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress = documentHeight > 0
    ? (scrollTop / documentHeight) * 100
    : 0;

  progressBar.style.width = `${progress}%`;

}

window.addEventListener('scroll', updateProgress, {
  passive: true
});

updateProgress();


/* 4. CONTADOR DE NUESTRA HISTORIA */

// 20 de marzo de 2026
// Recuerda: enero es 0, febrero 1 y marzo 2.

const relationshipStart = new Date(
  2026, 2, 20, 0, 0, 0
);

function updateCounter() {

  const now = new Date();

  let totalSeconds = Math.max(
    0,
    Math.floor((now - relationshipStart) / 1000)
  );

  const days = Math.floor(totalSeconds / 86400);

  totalSeconds %= 86400;

  const hours = Math.floor(totalSeconds / 3600);

  totalSeconds %= 3600;

  const minutes = Math.floor(totalSeconds / 60);

  const seconds = totalSeconds % 60;

  document.getElementById('days').textContent = days;

  document.getElementById('hours').textContent =
    String(hours).padStart(2, '0');

  document.getElementById('minutes').textContent =
    String(minutes).padStart(2, '0');

  document.getElementById('seconds').textContent =
    String(seconds).padStart(2, '0');

}

updateCounter();

setInterval(updateCounter, 1000);


/* 5. DISCOS DE MÚSICA */

const musicCards = document.querySelectorAll('.music-card');

musicCards.forEach((card) => {

  const audio = card.querySelector('audio');

  const vinyl = card.querySelector('.vinyl');

  audio.addEventListener('play', () => {

    // Solo una canción puede reproducirse a la vez.
    document.querySelectorAll('audio').forEach((otherAudio) => {

      if (otherAudio !== audio) {
        otherAudio.pause();
      }

    });

    document.querySelectorAll('.vinyl').forEach((otherVinyl) => {
      otherVinyl.classList.remove('playing');
    });

    vinyl.classList.add('playing');

  });

  audio.addEventListener('pause', () => {
    vinyl.classList.remove('playing');
  });

  audio.addEventListener('ended', () => {
    vinyl.classList.remove('playing');
  });

});


/* 6. SORPRESA DE LA DEDICATORIA */

const surpriseButton =
  document.getElementById('surprise-button');

const surpriseMessage =
  document.getElementById('surprise-message');

surpriseButton.addEventListener('click', () => {

  const opening = surpriseMessage.hidden;

  surpriseMessage.hidden = !opening;

  surpriseButton.textContent = opening
    ? 'CERRAR MI MENSAJE ♡'
    : 'TOCA AQUÍ, CACHAQUITA ♡';

  if (opening) {

    surpriseMessage.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });

  }

});


/* 7. CAJA DE REGALO DE COVEÑAS */

const giftButton =
  document.getElementById('gift-button');

const tripReveal =
  document.getElementById('trip-reveal');

let giftOpened = false;

giftButton.addEventListener('click', () => {

  if (giftOpened) {
    return;
  }

  giftOpened = true;

  // Animación de la caja.
  giftButton.classList.add('opened');

  giftButton.setAttribute('aria-expanded', 'true');

  giftButton.querySelector('.gift-hint').textContent =
    '¡ESTO RECIÉN EMPIEZA, CACHAQUITA! ♡';

  // Pequeña pausa para disfrutar la apertura.
  setTimeout(() => {

    tripReveal.hidden = false;

    createHearts();

    setTimeout(() => {

      tripReveal.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });

    }, 350);

  }, 800);

});


/* 8. LLUVIA DE CORAZONES */

function createHearts() {

  const symbols = ['♡', '♥', '✧', '❀', '💕'];

  for (let i = 0; i < 32; i++) {

    const heart = document.createElement('span');

    heart.className = 'floating-heart';

    heart.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left = `${Math.random() * 100}vw`;

    heart.style.fontSize =
      `${12 + Math.random() * 20}px`;

    heart.style.animationDuration =
      `${3 + Math.random() * 4}s`;

    heart.style.animationDelay =
      `${Math.random() * 1.5}s`;

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 8000);

  }

}
