

const reasons = [
  [
    "Tu manera de hablar",
    "Nunca pienses que hablas demasiado. Tienes una forma tan tuya de contar las cosas, de emocionarte con una historia y de llenar cualquier silencio con tus palabras. No pierdas nunca esa espontaneidad. Tu voz, tus ocurrencias y hasta tus historias más pequeñas hacen parte de lo bonita que es tu esencia."
  ],
  [
    "Tu corazón tan bonito",
    "Aunque a veces no lo notes, tienes un corazón enorme. Sientes mucho, te emocionas mucho y hay cosas que te llegan al alma. Nunca permitas que el mundo te haga creer que sentir tan bonito es una debilidad. Esa sensibilidad es una de las cosas más preciosas que tienes."
  ],
  [
    "Esa niña consentida",
    "Hay una niña dentro de ti que merece todos los mimos, todos los detalles y todas las cosas bonitas del mundo. Nunca te dé vergüenza tener antojos, ilusionarte con cositas pequeñas o querer que te consientan. No dejes que la vida te quite esa parte tan linda de ti."
  ],
  [
    "Tu carácter",
    "Tienes un carácter que se hace notar, una personalidad que no pasa desapercibida y una manera muy particular de defender lo que piensas. No tienes que apagar tu personalidad para encajar en ningún lugar. Aprende, crece y sigue siendo esa mujer con voz propia."
  ],
  [
    "Tu miradita",
    "Hay miradas que dicen más que mil palabras, y tú tienes una de esas. Esa forma de mirar, de torcer los ojitos y de expresar hasta lo que no quieres decir. Ojalá nunca pierdas esos gestos tan tuyos que hacen que seas imposible de confundir con alguien más."
  ],
  [
    "Tu lado penoso",
    "Aunque tengas un carácter enorme, también tienes ese lado tímido que aparece cuando algo te da vergüenza. Y es precioso que dentro de una mujer tan llena de personalidad exista también esa dulzura. No tienes que ser siempre fuerte ni tener siempre una respuesta."
  ],
  [
    "Tu alegría por las cositas pequeñas",
    "Ojalá nunca dejes de emocionarte por un chocolatito, un helado, un detalle inesperado o cualquier cosita que te haga feliz. Que nunca te dé pena disfrutar de las pequeñas alegrías. La vida también está hecha de esos momentos que parecen insignificantes, pero iluminan el día."
  ],
  [
    "Tu forma de sentir",
    "Tú eres de esas personas que sienten con intensidad. A veces una cosita puede hacerte llorar, emocionarte o ponerte sentimental. Y está bien. No tienes que disculparte por tener un corazón que siente tanto. Ojalá siempre encuentres motivos para llorar de felicidad."
  ],
  [
    "Esa mujer tan auténtica",
    "No eres una copia de nadie, y espero que nunca intentes serlo. Tienes tus gustos, tus manías, tus opiniones, tus ocurrencias y hasta tus días de mal genio. Todo eso forma parte de una persona auténtica. Nunca pierdas la valentía de ser tú misma."
  ],
  [
    "Tu belleza",
    "Ojalá algún día puedas verte con los mismos ojos con los que mereces ser vista. No solamente por lo bonita que eres por fuera, sino por todos esos detalles que te hacen especial. Tu sonrisa, tus gestos, tu forma de expresarte y esa esencia que no se puede copiar."
  ],
  [
    "Tu mundo rosa",
    "Que nunca te falte el rosa en la vida, ni las cosas bonitas que te hacen ilusión. Sigue disfrutando de tus colores favoritos, de tus gustos y de todo aquello que te hace sentir tú. No tienes que dejar de ser delicada, femenina o soñadora para demostrar lo fuerte que eres."
  ],
  [
    "Tu amor por maquillarte",
    "Nunca dejes de disfrutar esos momentos frente al espejo, eligiendo tus maquillajes y dedicándote tiempo. Que maquillarte sea siempre una forma de divertirte y expresarte, nunca una obligación para sentirte bonita. Porque ya eres preciosa incluso en tus días más sencillos."
  ],
  [
    "Tu imaginación y tus sueños",
    "Deseo que nunca te quedes pequeña por miedo a intentar algo grande. Que te permitas soñar, equivocarte, aprender y volver a empezar. Hay muchísimas cosas bonitas esperándote y una vida entera de posibilidades que todavía no conoces. Confía en todo lo que puedes llegar a ser."
  ],
  [
    "Tu ternura por los gatitos",
    "Hay algo muy bonito en las personas que encuentran ternura en los animalitos. Esa ilusión que te producen los gatitos dice mucho de ese lado dulce que llevas dentro. Ojalá nunca pierdas esa capacidad de emocionarte con los seres más pequeñitos."
  ],
  [
    "Tu manera de disfrutar la comida",
    "La vida también se disfruta con un buen antojo, un heladito y esas ganas tuyas de comer algo rico. Nunca pierdas esa capacidad de encontrar felicidad en los pequeños placeres. Que siempre tengas una mesa llena de cosas deliciosas y motivos para sonreír."
  ],
  [
    "Tu amor por dormir",
    "Ojalá siempre tengas tiempo para descansar, para cerrar los ojitos sin preocupaciones y para regalarte esos ratitos de tranquilidad que tanto necesitas. No tienes que estar haciendo algo todo el tiempo para demostrar cuánto vales. También mereces pausas, calma y días tranquilos."
  ],
  [
    "Tus ocurrencias",
    "Tienes una manera tan particular de salir con cualquier comentario, de hacer un berrinche por una bobadita o de convertir una situación normal en una historia. Nunca pierdas esa chispa. El mundo necesita más personas que sepan reírse, jugar y disfrutar de su propia locura bonita."
  ],
  [
    "Tu amor por el orden",
    "Esa manera tuya de querer que todo esté en su sitio también habla de tu personalidad. Te gusta cuidar los detalles y que las cosas tengan su lugar. Ojalá siempre encuentres espacios donde también puedas sentir esa tranquilidad que tanto te gusta."
  ],
  [
    "Tu sensibilidad escondida",
    "A veces detrás de una respuesta seria, una mirada maluca o un comentario fuerte hay una persona mucho más sensible de lo que los demás imaginan. Nunca sientas que tienes que esconder esa parte de ti. No tienes que demostrar fortaleza a cada segundo."
  ],
  [
    "La mujer que estás construyendo",
    "Quizás todavía tengas dudas, días difíciles o momentos en los que no sepas si estás haciendo las cosas bien. Pero quiero que recuerdes que estás creciendo, aprendiendo y construyendo tu propio camino. No te compares con nadie. Tu proceso también merece paciencia, respeto y orgullo."
  ],
  [
    "Simplemente tú",
    "Y esta última rosa no es por una característica, por un gusto ni por una de tus ocurrencias. Es por ti. Por la persona que eres cuando nadie te está mirando, por todo lo que has superado, por lo que sueñas, por lo que llevas dentro y por todo lo bonito que todavía te espera. Nunca olvides que tu existencia ya es motivo suficiente para celebrar. No tienes que ser perfecta, no tienes que complacer a todo el mundo y no tienes que convertirte en alguien diferente. Sigue floreciendo a tu manera, mi Cachaquita. El mundo merece conocer todo lo bonito que hay en ti."
  ]
];


// Centros aproximados de las 21 rosas en la imagen.
// Cada posición está expresada en porcentaje del ancho y alto.

const rosePositions = [
  // Primera fila
  [27, 21],
  [40, 18],
  [51, 18],
  [65, 19],
  [77, 22],

  // Segunda fila
  [32, 30],
  [45, 29],
  [58, 29],
  [73, 31],

  // Tercera fila
  [26, 39],
  [39, 38],
  [52, 37],
  [66, 38],
  [79, 39],

  // Cuarta fila
  [31, 48],
  [45, 47],
  [58, 47],
  [72, 48],

  // Quinta fila
  [39, 56],
  [52, 55],
  [66, 56]
];


const hotspots = document.getElementById("hotspots");
const startCover = document.getElementById("startCover");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

const messageOverlay = document.getElementById("messageOverlay");
const messageNumber = document.getElementById("messageNumber");
const messageTitle = document.getElementById("messageTitle");
const messageContent = document.getElementById("messageContent");

const finalOverlay = document.getElementById("finalOverlay");
const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

const discovered = new Set();
let musicEnabled = false;
let finalButton;

// Construir las zonas de las rosas
rosePositions.forEach(([x, y], index) => {
  const button = document.createElement("button");

  button.className = "rose-hotspot";
  button.type = "button";
  button.style.left = `${x}%`;
  button.style.top = `${y}%`;

  button.setAttribute(
    "aria-label",
    `Descubrir rosa número ${index + 1}`
  );

  button.addEventListener("click", () => openRose(index, button));

  hotspots.appendChild(button);
});

// Abrir la experiencia
document.getElementById("openBouquet").addEventListener("click", async () => {
  startCover.classList.add("closed");
  hotspots.classList.add("active");

  try {
    await music.play();
    musicEnabled = true;
    musicButton.textContent = "♫ Silenciar música";
  } catch {
    musicButton.textContent = "♫ Activar música";
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Abrir cada rosa


function openRose(index, button) {

  const [title, message] = reasons[index];

  // Preparar el mensaje
  messageNumber.textContent =
    `ROSA ${String(index + 1).padStart(2, "0")}`;

  messageTitle.textContent = title;
  messageContent.textContent = message;

  // Reiniciar animación de la rosa
  button.classList.remove("blooming");
  void button.offsetWidth;
  button.classList.add("blooming");

  // Mostrar la ventana del mensaje
  messageOverlay.classList.add("visible");

  // Comprobar si es la primera vez que descubre esta rosa
  if (!discovered.has(index)) {

    discovered.add(index);

    button.classList.add("discovered");

    updateProgress();

    // Efectos visuales
    createSparkles(button);
    createRosePetals(button);
    createRoseGlow(button);

  }

  // Retirar la animación temporal
  setTimeout(() => {
    button.classList.remove("blooming");
  }, 1000);

}



/* =====================================
   PÉTALOS QUE NACEN AL TOCAR UNA ROSA
===================================== */

function createRosePetals(button) {

  const rect = button.getBoundingClientRect();

  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  const colors = [
    "#f7b8c5",
    "#ffe1a8",
    "#fff0dc",
    "#e99aaf"
  ];

  for (let i = 0; i < 12; i++) {

    const petal = document.createElement("span");

    petal.textContent = Math.random() > 0.5 ? "✿" : "✧";

    petal.style.position = "fixed";
    petal.style.left = `${centerX}px`;
    petal.style.top = `${centerY}px`;
    petal.style.color =
      colors[Math.floor(Math.random() * colors.length)];

    petal.style.fontSize = `${12 + Math.random() * 13}px`;
    petal.style.pointerEvents = "none";
    petal.style.zIndex = "60";

    document.body.appendChild(petal);

    const angle = (Math.PI * 2 * i) / 12;
    const distance = 45 + Math.random() * 55;

    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;

    petal.animate([
      {
        opacity: 0,
        transform: "translate(0,0) scale(.3) rotate(0deg)"
      },
      {
        opacity: 1,
        offset: .2,
        transform: "translate(0,0) scale(1.2) rotate(40deg)"
      },
      {
        opacity: 0,
        transform:
          `translate(${x}px,${y}px) scale(.2) rotate(220deg)`
      }
    ], {
      duration: 1200 + Math.random() * 400,
      easing: "ease-out"
    });

    setTimeout(() => petal.remove(), 1700);

  }

}


// Contador

function updateProgress() {

  const total = discovered.size;

  progressText.textContent = `${total} / 21`;

  progressFill.style.width =
    `${(total / 21) * 100}%`;

  if (total === 21) {

    const scene = document.getElementById("bouquetScene");

    scene.classList.add("celebrating");

    document.querySelector(".live-counter")
      .classList.add("complete");

    finalButton.disabled = false;
    finalButton.style.display = "block";

    createPetals(70);

    setTimeout(() => createPetals(50), 1000);
    setTimeout(() => createPetals(50), 2000);

    // Mostrar la invitación a descubrir la carta
    setTimeout(() => {
      finalButton.classList.add("ready");
    }, 1800);

  }

}


// Crear el botón final cuando se descubre la primera rosa
function createFinalButton() {
  if (finalButton) return;

  finalButton = document.createElement("button");
  finalButton.className = "gold-button";
  finalButton.textContent = "Descubrir la carta del centro ♡";
  finalButton.disabled = true;
  finalButton.style.display = "none";

  finalButton.style.position = "absolute";
  finalButton.style.zIndex = "12";
  finalButton.style.left = "50%";
  finalButton.style.bottom = "12%";
  finalButton.style.transform = "translateX(-50%)";

  finalButton.addEventListener("click", () => {
    if (discovered.size === 21) {
      finalOverlay.classList.add("visible");
      createPetals(50);
    }
  });

  document.querySelector(".bouquet-scene").appendChild(finalButton);
}

createFinalButton();

// Cerrar el mensaje
function closeMessage() {
  messageOverlay.classList.remove("visible");
}

document.getElementById("closeMessage").addEventListener("click", closeMessage);
document.getElementById("messageContinue").addEventListener("click", closeMessage);

messageOverlay.addEventListener("click", event => {
  if (event.target === messageOverlay) closeMessage();
});

// Volver al ramo desde la carta
document.getElementById("backToBouquet").addEventListener("click", () => {
  finalOverlay.classList.remove("visible");
});

// Música
musicButton.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicEnabled = true;
      musicButton.textContent = "♫ Silenciar música";
    } catch {
      musicButton.textContent = "No se pudo reproducir";
    }
  } else {
    music.pause();
    musicEnabled = false;
    musicButton.textContent = "♫ Activar música";
  }
});

// Destellos al descubrir una rosa
function createSparkles(element) {
  const rect = element.getBoundingClientRect();

  for (let i = 0; i < 9; i++) {
    const sparkle = document.createElement("span");

    sparkle.textContent = "✧";
    sparkle.style.position = "fixed";
    sparkle.style.left = `${rect.left + rect.width / 2}px`;
    sparkle.style.top = `${rect.top + rect.height / 2}px`;
    sparkle.style.color = "#ffe2a8";
    sparkle.style.fontSize = "20px";
    sparkle.style.pointerEvents = "none";
    sparkle.style.zIndex = "60";

    document.body.appendChild(sparkle);

    sparkle.animate([
      { opacity: 1, transform: "translate(0,0) scale(.5)" },
      {
        opacity: 0,
        transform: `translate(${Math.random() * 100 - 50}px, ${Math.random() * -90}px) scale(1.5)`
      }
    ], {
      duration: 950,
      easing: "ease-out"
    });

    setTimeout(() => sparkle.remove(), 1000);
  }
}

// Pétalos flotantes
const petalsContainer = document.getElementById("petals");

function createPetals(amount = 1) {
  for (let i = 0; i < amount; i++) {
    const petal = document.createElement("span");

    petal.className = "petal";
    petal.textContent = ["✿", "❀", "♡"][Math.floor(Math.random() * 3)];
    petal.style.left = `${Math.random() * 100}vw`;
    petal.style.fontSize = `${12 + Math.random() * 17}px`;
    petal.style.animationDuration = `${5 + Math.random() * 6}s`;

    petalsContainer.appendChild(petal);

    setTimeout(() => petal.remove(), 12000);
  }
}

setInterval(() => createPetals(1), 1100);


function createRoseGlow(button) {

  const rect = button.getBoundingClientRect();

  const glow = document.createElement("div");

  glow.style.position = "fixed";
  glow.style.left = `${rect.left + rect.width / 2}px`;
  glow.style.top = `${rect.top + rect.height / 2}px`;
  glow.style.width = "20px";
  glow.style.height = "20px";
  glow.style.border = "2px solid #ffe4a8";
  glow.style.borderRadius = "50%";
  glow.style.pointerEvents = "none";
  glow.style.zIndex = "65";
  glow.style.boxShadow = "0 0 20px #ffe4a8";

  document.body.appendChild(glow);

  glow.animate([
    {
      opacity: 1,
      width: "20px",
      height: "20px",
      transform: "translate(-50%, -50%) scale(1)"
    },
    {
      opacity: 0,
      width: "100px",
      height: "100px",
      transform: "translate(-50%, -50%) scale(1.5)"
    }
  ], {
    duration: 1000,
    easing: "ease-out",
    fill: "forwards"
  });

  setTimeout(() => glow.remove(), 1100);

}
