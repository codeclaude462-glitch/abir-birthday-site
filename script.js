
const memories = [
  {
    image: "🌷",
    heading: "A beautiful soul",
    text: "Some people make life more beautiful."
  },
  {
    image: "🐻💗",
    heading: "Sweet memories",
    text: "Every little moment becomes special."
  },
  {
    image: "🐸💕",
    heading: "Forever special",
    text: "You deserve all the happiness in the world."
  }
];

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");
}

function startExperience() {
  showScreen("birthday");
}

function noThanks() {
  alert("Hehe, you have to see your surprise! 💗");
}

function showMemory(number) {
  updateMemory(number);
  showScreen("memory");
}

let currentMemory = 1;

function updateMemory(number) {
  const memory = memories[number - 1];

  currentMemory = number;

  document.getElementById("memory-title").textContent =
    `MEMORY ${number} OF 3`;

  document.getElementById("memory-image").textContent =
    memory.image;

  document.getElementById("memory-heading").textContent =
    memory.heading;

  document.getElementById("memory-text").textContent =
    memory.text;

  document.getElementById("next").textContent =
    number === 3 ? "OPEN YOUR LETTER 💌" : "NEXT MEMORY ♡";
}

function nextMemory() {
  if (currentMemory < 3) {
    updateMemory(currentMemory + 1);
  } else {
    showScreen("letter");
  }
}
