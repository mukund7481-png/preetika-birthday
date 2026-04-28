const reasonsGrid = document.getElementById("reasonsGrid");
const giftCards = Array.from(document.querySelectorAll(".gift-card"));
const typingLine = document.getElementById("typingLine");
const floatingHearts = document.getElementById("floatingHearts");
const confettiLayer = document.getElementById("confettiLayer");
const fireworksLayer = document.getElementById("fireworksLayer");
const musicToggle = document.getElementById("musicToggle");
const confettiButton = document.getElementById("confettiButton");
const secretWishButton = document.getElementById("secretWishButton");
const heroWishButton = document.getElementById("heroWishButton");
const secretOverlay = document.getElementById("secretOverlay");
const closeOverlayButton = document.getElementById("closeOverlayButton");
const overlayCelebrateButton = document.getElementById("overlayCelebrateButton");
const startGameButton = document.getElementById("startGameButton");
const gameBoard = document.getElementById("gameBoard");
const gameMessage = document.getElementById("gameMessage");
const scoreValue = document.getElementById("scoreValue");
const timeValue = document.getElementById("timeValue");

const loveNotes = [
  "You are my favorite calm in a noisy world.",
  "Your smile turns ordinary moments into memories.",
  "Being close to you feels like home in the sweetest way.",
  "The world looks softer whenever I think of you.",
  "You make love feel gentle, warm, and beautifully real."
];

const reasons = [
  "your smile lights up every room",
  "your kindness feels effortless",
  "you make simple moments magical",
  "your laugh is pure happiness",
  "you carry softness and strength together",
  "you listen with your whole heart",
  "you make love feel peaceful",
  "you are beautiful inside and out",
  "you make every day brighter",
  "your presence feels like comfort",
  "you are thoughtful in little ways",
  "you make memories feel golden",
  "your eyes hold so much warmth",
  "you care deeply and sincerely",
  "you make ordinary talks feel special",
  "you inspire gentleness",
  "you make life feel sweeter",
  "your heart is so lovely",
  "you make me smile without trying",
  "you bring calm to my chaos",
  "you are adorable when you are happy",
  "you make affection feel easy",
  "your soul feels rare",
  "you are the prettiest distraction",
  "you turn little things into favorites",
  "you are graceful in your own way",
  "you make time feel softer",
  "you are full of quiet magic",
  "your care stays with me",
  "you make love feel safe",
  "you have the sweetest energy",
  "you make hearts feel understood",
  "you are lovely in every mood",
  "your joy is contagious",
  "you make closeness feel natural",
  "you are my softest thought",
  "you bring warmth wherever you go",
  "you are full of light",
  "you make everything feel more alive",
  "your smile deserves endless reasons",
  "you make hugs feel imagined even from afar",
  "you are easy to adore",
  "your voice would make any day better",
  "you make caring feel beautiful",
  "you make my heart feel lucky",
  "you are gentle and unforgettable",
  "your presence lingers in the best way",
  "you make romance feel real",
  "you are sweetness with sparkle",
  "you make every wish sound possible",
  "you are lovely beyond words",
  "you bring softness to my thoughts",
  "you make my world prettier",
  "your smile feels like sunshine",
  "you make everything more meaningful",
  "you are the cutest reason to daydream",
  "you turn feelings into poetry",
  "you make love notes write themselves",
  "your heart deserves all the flowers",
  "you are beautiful in little details",
  "you make silence feel close",
  "you are worth celebrating every day",
  "you make affection feel endless",
  "you are all kinds of lovely",
  "your happiness matters so much",
  "you make memories glow",
  "you are soft and strong at once",
  "you make sweetness feel effortless",
  "you are the reason smiles happen",
  "you make wishes feel personal",
  "your existence feels like a gift",
  "you make laughter feel warmer",
  "you are the prettiest peace",
  "you make hearts feel safe",
  "you bring sparkle without trying",
  "you are the cutest part of many thoughts",
  "you make every hello feel better",
  "your heart carries so much beauty",
  "you make time with you precious",
  "you are unforgettable in the gentlest way",
  "you make the world kinder",
  "you are a whole bouquet of lovely things",
  "you make caring feel natural",
  "you are graceful even in small moments",
  "you make happiness feel close",
  "you are the reason tenderness matters",
  "you make every day worth noticing",
  "your smile stays in my mind",
  "you are magical without trying to be",
  "you make love feel calm and bright",
  "you are one of my favorite blessings",
  "you make dreams feel warmer",
  "you carry beauty so lightly",
  "you make everything more heartfelt",
  "you are my favorite person to celebrate",
  "you make this world softer",
  "you are cute in the most effortless way",
  "you make little moments unforgettable",
  "you are precious to my heart",
  "you make affection bloom",
  "you are the loveliest thought to end on"
];

let audioContext;
let masterGain;
let noteTimer = null;
let typingIndex = 0;
let noteIndex = 0;
let musicEnabled = false;
let gameScore = 0;
let gameTime = 20;
let gameActive = false;
let spawnInterval = null;
let countdownInterval = null;

function populateReasons() {
  const content = reasons.slice(0, 100).map((reason, index) => `
    <article class="reason-card">
      <strong>${index + 1}.</strong>
      <p>I adore you because ${reason}.</p>
    </article>
  `).join("");

  reasonsGrid.innerHTML = content;
}

function typeLoveNotes() {
  const current = loveNotes[noteIndex];
  typingLine.textContent = current.slice(0, typingIndex);
  typingIndex += 1;

  if (typingIndex <= current.length) {
    window.setTimeout(typeLoveNotes, 52);
    return;
  }

  window.setTimeout(() => {
    typingIndex = 0;
    noteIndex = (noteIndex + 1) % loveNotes.length;
    typingLine.textContent = "";
    typeLoveNotes();
  }, 1700);
}

function spawnFloatingHeart() {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = Math.random() > 0.35 ? "\u2665" : "\u2726";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.animationDuration = `${7 + Math.random() * 5}s`;
  heart.style.setProperty("--drift-x", `${(Math.random() - 0.5) * 140}px`);
  heart.style.color = Math.random() > 0.4 ? "#ff7ba6" : "#f6c96b";
  floatingHearts.appendChild(heart);

  window.setTimeout(() => {
    heart.remove();
  }, 12000);
}

function startFloatingHearts() {
  for (let i = 0; i < 12; i += 1) {
    window.setTimeout(spawnFloatingHeart, i * 280);
  }

  window.setInterval(spawnFloatingHeart, 1200);
}

function createConfetti(count = 44) {
  const colors = ["#ff7ba6", "#ffc5d8", "#f6c96b", "#f1ddff", "#ffffff"];

  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = `${3.5 + Math.random() * 2.2}s`;
    piece.style.animationDelay = `${Math.random() * 0.18}s`;
    piece.style.setProperty("--drift-x", `${(Math.random() - 0.5) * 240}px`);
    confettiLayer.appendChild(piece);

    window.setTimeout(() => {
      piece.remove();
    }, 6500);
  }
}

function createFireworks(bursts = 8) {
  for (let i = 0; i < bursts; i += 1) {
    window.setTimeout(() => {
      const burst = document.createElement("span");
      burst.className = "firework";
      burst.style.left = `${12 + Math.random() * 76}%`;
      burst.style.top = `${12 + Math.random() * 58}%`;
      burst.style.background = `radial-gradient(circle, rgba(255,255,255,0.98) 0%, ${["#ff7ba6", "#f6c96b", "#d49fff", "#ffacc6"][Math.floor(Math.random() * 4)]} 30%, rgba(255, 123, 166, 0) 72%)`;
      fireworksLayer.appendChild(burst);

      window.setTimeout(() => {
        burst.remove();
      }, 1000);
    }, i * 170);
  }
}

function openGift(card) {
  const isOpen = card.classList.toggle("open");

  if (isOpen) {
    createConfetti(16);
  }
}

function openSecretWish() {
  secretOverlay.classList.add("open");
  secretOverlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("overlay-open");
  createConfetti(30);
}

function closeSecretWish() {
  secretOverlay.classList.remove("open");
  secretOverlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("overlay-open");
}

function ensureAudio() {
  if (audioContext) {
    return;
  }

  audioContext = new window.AudioContext();
  masterGain = audioContext.createGain();
  masterGain.gain.value = 0.045;
  masterGain.connect(audioContext.destination);
}

function playTone(frequency, startTime, duration) {
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, startTime);
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(0.18, startTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  oscillator.connect(gain);
  gain.connect(masterGain);
  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.02);
}

function scheduleMusic() {
  if (!musicEnabled || !audioContext) {
    return;
  }

  const melody = [392, 523.25, 587.33, 523.25, 659.25, 587.33, 523.25, 392];
  const now = audioContext.currentTime;

  melody.forEach((note, index) => {
    playTone(note, now + index * 0.42, 0.34);
  });

  noteTimer = window.setTimeout(scheduleMusic, melody.length * 420);
}

async function toggleMusic() {
  ensureAudio();

  if (audioContext.state === "suspended") {
    await audioContext.resume();
  }

  musicEnabled = !musicEnabled;
  musicToggle.textContent = musicEnabled ? "Music On" : "Music Off";
  musicToggle.setAttribute("aria-pressed", String(musicEnabled));

  if (musicEnabled) {
    scheduleMusic();
  } else {
    clearTimeout(noteTimer);
  }
}

function resetGameBoard() {
  Array.from(gameBoard.querySelectorAll(".game-heart")).forEach((heart) => heart.remove());
}

function updateGameUi() {
  scoreValue.textContent = String(gameScore);
  timeValue.textContent = String(gameTime);
}

function finishGame(win) {
  gameActive = false;
  clearInterval(spawnInterval);
  clearInterval(countdownInterval);
  startGameButton.textContent = "Play Again";
  gameMessage.hidden = false;
  gameMessage.textContent = win
    ? "You filled the love meter. Fireworks for Preetika!"
    : "Still adorable. Try once more and catch more hearts.";
  resetGameBoard();

  if (win) {
    createConfetti(30);
    createFireworks(10);
  }
}

function spawnGameHeart() {
  if (!gameActive) {
    return;
  }

  const heart = document.createElement("button");
  heart.type = "button";
  heart.className = "game-heart";
  heart.textContent = Math.random() > 0.25 ? "\uD83D\uDC97" : "\uD83C\uDF81";
  heart.style.left = `${8 + Math.random() * 82}%`;
  heart.style.top = `${18 + Math.random() * 60}%`;

  heart.addEventListener("click", () => {
    if (!gameActive) {
      return;
    }

    gameScore += 1;
    updateGameUi();
    heart.remove();
    createConfetti(8);

    if (gameScore >= 12) {
      finishGame(true);
    }
  });

  gameBoard.appendChild(heart);
  window.setTimeout(() => heart.remove(), 2800);
}

function startGame() {
  gameActive = true;
  gameScore = 0;
  gameTime = 20;
  updateGameUi();
  resetGameBoard();
  gameMessage.hidden = false;
  gameMessage.textContent = "Collect 12 hearts before the timer ends.";
  startGameButton.textContent = "Playing...";

  window.setTimeout(() => {
    if (gameActive) {
      gameMessage.hidden = true;
    }
  }, 900);

  clearInterval(spawnInterval);
  clearInterval(countdownInterval);

  spawnInterval = window.setInterval(spawnGameHeart, 520);
  countdownInterval = window.setInterval(() => {
    gameTime -= 1;
    updateGameUi();

    if (gameTime <= 0 && gameActive) {
      finishGame(gameScore >= 12);
    }
  }, 1000);
}

giftCards.forEach((card) => {
  card.addEventListener("click", () => openGift(card));
});

musicToggle.addEventListener("click", toggleMusic);
confettiButton.addEventListener("click", () => {
  createConfetti(48);
  createFireworks(6);
});
secretWishButton.addEventListener("click", openSecretWish);
heroWishButton.addEventListener("click", openSecretWish);
closeOverlayButton.addEventListener("click", closeSecretWish);
overlayCelebrateButton.addEventListener("click", () => {
  createConfetti(54);
  createFireworks(12);
});
secretOverlay.addEventListener("click", (event) => {
  if (event.target === secretOverlay) {
    closeSecretWish();
  }
});
startGameButton.addEventListener("click", startGame);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && secretOverlay.classList.contains("open")) {
    closeSecretWish();
  }
});

populateReasons();
typeLoveNotes();
startFloatingHearts();
