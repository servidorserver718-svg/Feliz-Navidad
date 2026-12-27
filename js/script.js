
const screens = [...document.querySelectorAll(".screen")];
const previousButton = document.getElementById("previousButton");
const nextButton = document.getElementById("nextButton");
const progressFill = document.getElementById("progressFill");
const chapterName = document.getElementById("chapterName");
const chapterNumber = document.getElementById("chapterNumber");

let currentScreen = 0;
let reasonIndex = 0;
let giftOpened = false;
let secretRevealed = false;

const reasons = [
  "Amo lo mucho que hablas, porque podría escucharte durante horas.",
  "Amo lo consentida que eres y todos tus caprichitos.",
  "Amo cuando me tuerces los ojos.",
  "Amo cuando me miras maluco, aunque sé que estás a punto de regañarme.",
  "Amo cuando te enojas, incluso cuando me toca tener paciencia contigo.",
  "Amo cuando quieres un chocolate y se te antoja de repente.",
  "Amo que siempre quieras helado. ¡Siempre!",
  "Amo lo penosa que eres.",
  "Amo lo grosera que puedes llegar a ser.",
  "Amo lo lengua larga que eres y todo lo que tienes por contar.",
  "Amo lo llorona que eres, incluso por esas cositas que te llegan al corazón.",
  "Amo lo comelona que eres.",
  "Amo cuando te maquillas y lo hermosa que te ves.",
  "Amo que te encanten los maquillajes.",
  "Amo que siempre tengas sueño.",
  "Amo cuando me haces berrinches.",
  "Amo que seas tan estricta con el orden.",
  "Amo que ames McDonald's, aunque a mí no me guste tanto.",
  "Amo que te gusten los gatitos.",
  "Amo que ames el color rosa.",
  "Amo que ames las flores."
];

function canAdvance() {
  if (currentScreen === 4 && reasonIndex !== reasons.length - 1) {
    return false;
  }

  if (currentScreen === 6 && !giftOpened) {
    return false;
  }

  return currentScreen < screens.length - 1;
}

function updateNavigation() {
  previousButton.disabled = currentScreen === 0;

  nextButton.disabled = !canAdvance();
  nextButton.textContent =
    currentScreen === screens.length - 1
      ? "Final"
      : "Siguiente →";

  const progress = ((currentScreen + 1) / screens.length) * 100;
  progressFill.style.width = progress + "%";

  chapterName.textContent =
    screens[currentScreen].dataset.title;

  chapterNumber.textContent =
    String(currentScreen + 1).padStart(2, "0") +
    " / " +
    String(screens.length).padStart(2, "0");
}

function showScreen(index) {
  if (index < 0 || index >= screens.length) return;

  screens[currentScreen].classList.remove("active");
  currentScreen = index;
  screens[currentScreen].classList.add("active");

  updateNavigation();

  if (currentScreen === screens.length - 1) {
    document.getElementById("secretButton").focus();
  }
}

function nextScreen() {
  if (!canAdvance()) return;
  showScreen(currentScreen + 1);
}

function previousScreen() {
  if (currentScreen > 0) {
    showScreen(currentScreen - 1);
  }
}

previousButton.addEventListener("click", previousScreen);
nextButton.addEventListener("click", nextScreen);

document.querySelectorAll(".next-button").forEach(button => {
  button.addEventListener("click", () => {
    nextScreen();
  });
});

// 21 RAZONES

const reasonText = document.getElementById("reasonText");
const reasonNumber = document.getElementById("reasonNumber");
const reasonPrevious = document.getElementById("reasonPrevious");
const reasonNext = document.getElementById("reasonNext");
const reasonCard = document.getElementById("reasonCard");
const reasonsContinue = document.getElementById("reasonsContinue");
const reasonHint = document.getElementById("reasonHint");

function displayReason() {
  reasonCard.style.animation = "none";
  void reasonCard.offsetWidth;
  reasonCard.style.animation = "cardAppear .4s ease";

  reasonText.textContent = reasons[reasonIndex];
  reasonNumber.textContent =
    String(reasonIndex + 1).padStart(2, "0");

  reasonPrevious.disabled = reasonIndex === 0;

  reasonNext.disabled = reasonIndex === reasons.length - 1;

  if (reasonIndex === reasons.length - 1) {
    reasonNext.textContent = "¡Las 21 razones! ♡";
    reasonsContinue.classList.remove("hidden");
    reasonHint.textContent = "Y todavía podría darte muchísimas razones más.";
  } else {
    reasonNext.textContent = "La siguiente ♡";
    reasonsContinue.classList.add("hidden");
    reasonHint.textContent = "Una por una, porque todas merecen su momento.";
  }

  updateNavigation();
}

reasonNext.addEventListener("click", () => {
  if (reasonIndex < reasons.length - 1) {
    reasonIndex++;
    displayReason();
  }
});

reasonPrevious.addEventListener("click", () => {
  if (reasonIndex > 0) {
    reasonIndex--;
    displayReason();
  }
});

reasonsContinue.addEventListener("click", nextScreen);

// MÚSICA


// MÚSICA AMBIENTAL

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const musicLabel = document.getElementById("musicLabel");

let musicStarted = false;
let musicMuted = false;

// Intentar iniciar la música al cargar la experiencia
async function startMusic() {
  if (musicMuted || musicStarted) return;

  try {
    await music.play();
    musicStarted = true;
    musicLabel.textContent = "Música activada ♫";
  } catch (error) {
    // El navegador puede exigir una interacción del usuario.
    musicLabel.textContent = "Toca para activar la música ♫";
  }
}

// Intento inicial
startMusic();

// Si el navegador bloqueó el autoplay,
// iniciar la música con el primer toque o interacción.
async function startMusicOnInteraction() {
  if (!musicStarted && !musicMuted) {
    await startMusic();
  }

  if (musicStarted) {
    document.removeEventListener("click", startMusicOnInteraction);
    document.removeEventListener("touchstart", startMusicOnInteraction);
    document.removeEventListener("keydown", startMusicOnInteraction);
  }
}

document.addEventListener("click", startMusicOnInteraction);
document.addEventListener("touchstart", startMusicOnInteraction);
document.addEventListener("keydown", startMusicOnInteraction);

// Control para silenciar o activar
musicButton.addEventListener("click", async (event) => {
  event.stopPropagation();

  if (!music.paused) {
    music.pause();
    musicMuted = true;
    musicLabel.textContent = "Música apagada";
  } else {
    musicMuted = false;

    try {
      await music.play();
      musicStarted = true;
      musicLabel.textContent = "Música activada ♫";
    } catch (error) {
      musicLabel.textContent = "Toca para activar la música";
    }
  }
});


// REGALO

const giftButton = document.getElementById("giftButton");
const giftMessage = document.getElementById("giftMessage");
const giftContinue = document.getElementById("giftContinue");

giftButton.addEventListener("click", () => {
  if (giftOpened) return;

  giftOpened = true;

  giftButton.querySelector(".gift-box").textContent = "💝";

  giftMessage.textContent =
    "Mi regalo más bonito es poder compartir contigo " +
    "momentos que algún día se convertirán en recuerdos inolvidables. " +
    "Y todavía guardo una última sorpresa para ti... ♡";

  giftContinue.disabled = false;
  giftButton.querySelector("span:last-child").textContent =
    "¡Tu regalo ha sido descubierto!";

  createConfetti(70);
  updateNavigation();
});

giftContinue.addEventListener("click", nextScreen);

// CELEBRACIÓN

document.getElementById("celebrateButton").addEventListener("click", () => {
  createConfetti(130);

  document.getElementById("celebrationMessage").textContent =
    "¡Que todos tus deseos se hagan realidad, mi Cachaquita! ♡";
});

// SECRETO FINAL

const secretButton = document.getElementById("secretButton");
const secretMessage = document.getElementById("secretMessage");
const secretLock = document.getElementById("secretLock");

secretButton.addEventListener("click", () => {
  if (secretRevealed) return;

  secretRevealed = true;

  secretLock.textContent = "💗";
  secretMessage.classList.remove("hidden");
  secretButton.classList.add("hidden");

  createConfetti(100);
});

// PÉTALOS FLOTANTES

const petalsContainer = document.getElementById("petals");
const petalSymbols = ["✿", "❀", "♡", "✧"];

function createPetal() {
  const petal = document.createElement("span");

  petal.className = "petal";
  petal.textContent =
    petalSymbols[Math.floor(Math.random() * petalSymbols.length)];

  petal.style.left = Math.random() * 100 + "vw";
  petal.style.fontSize = (12 + Math.random() * 16) + "px";
  petal.style.animationDuration = (7 + Math.random() * 7) + "s";

  petalsContainer.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, 15000);
}

setInterval(createPetal, 850);

// CONFETI

function createConfetti(amount) {
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("span");

    piece.className = "confetti";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background =
      ["#e9c9cd", "#e8d5b5", "#bd9857", "#ffffff"][
        Math.floor(Math.random() * 4)
      ];

    piece.style.animationDuration = (2 + Math.random() * 3) + "s";

    document.body.appendChild(piece);

    setTimeout(() => piece.remove(), 5500);
  }
}

// INICIO

displayReason();
updateNavigation();



// CARTA PARA MI CACHAQUITA

const openLetterButton =
  document.getElementById("openLetterButton");

const letterEnvelope =
  document.getElementById("letterEnvelope");

const letterPaper =
  document.getElementById("letterPaper");

const letterContinue =
  document.getElementById("letterContinue");

openLetterButton.addEventListener("click", () => {
  letterEnvelope.classList.add("opened");

  openLetterButton.classList.add("hidden");

  setTimeout(() => {
    letterPaper.classList.remove("hidden");
    letterContinue.classList.remove("hidden");
  }, 650);
});

// GALERÍA DE RECUERDOS DE MI CACHAQUITA

const galleryPhotos = [
  {
    image: "assets/images/recuerdo-1.webp",
    caption: "Mi lugar favorito siempre será cerquita de ti. ♡"
  },
  {
    image: "assets/images/recuerdo-2.webp",
    caption: "Esa belleza tuya que nunca pasa desapercibida."
  },
  {
    image: "assets/images/recuerdo-3.webp",
    caption: "Qué bonita eres, mi Cachaquita."
  },
  {
    image: "assets/images/recuerdo-4.webp",
    caption: "Hasta tus pequeñas ocurrencias me encantan."
  },
  {
    image: "assets/images/recuerdo-5.webp",
    caption: "Desde pequeñita ya eras una personita especial."
  },
  {
    image: "assets/images/recuerdo-6.webp",
    caption: "Y pensar que la vida me tenía preparado conocerte."
  }
];

let galleryIndex = 0;

const galleryImage = document.getElementById("galleryImage");
const galleryCaption = document.getElementById("galleryCaption");
const galleryNumber = document.getElementById("galleryNumber");
const polaroid = document.getElementById("polaroid");

function showGalleryPhoto(index) {
  galleryIndex = index;

  polaroid.classList.add("changing");

  setTimeout(() => {
    galleryImage.src = galleryPhotos[index].image;
    galleryCaption.textContent = galleryPhotos[index].caption;

    galleryNumber.textContent =
      String(index + 1).padStart(2, "0");

    polaroid.classList.remove("changing");
  }, 300);
}

document.getElementById("galleryNext").addEventListener("click", () => {
  const next = (galleryIndex + 1) % galleryPhotos.length;
  showGalleryPhoto(next);
});

document.getElementById("galleryPrevious").addEventListener("click", () => {
  const previous =
    (galleryIndex - 1 + galleryPhotos.length) % galleryPhotos.length;

  showGalleryPhoto(previous);
});
