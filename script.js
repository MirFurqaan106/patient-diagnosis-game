// Diagnose the Patient — Scenario Learning Game
// Plain JavaScript, no libraries. Every step is commented so a beginner can follow it.

// ---- The story ----
// Each scene has some text and a list of choices.
// A choice moves you to another scene (by its key).
// Some scenes give you a "clue" — evidence that helps the final diagnosis.

const scenes = {
  start: {
    text: "A 34-year-old patient arrives at your clinic with a fever of 39°C, a cough and chest pain for 4 days. What do you do first?",
    options: [
      { label: "Ask about the symptoms in detail", next: "history" },
      { label: "Order a chest X-ray", next: "xray" },
      { label: "Prescribe antibiotics straight away", next: "rushed" }
    ]
  },

  history: {
    text: "The chest pain is sharp and worse when breathing deeply. There is no coloured sputum. She had flu last week, but no recent travel. What next?",
    options: [
      { label: "Order a chest X-ray", next: "xray" },
      { label: "Order a blood test", next: "blood" }
    ]
  },

  xray: {
    text: "The chest X-ray shows an opacity in the lower right lung — a patch that should not be there. This is a sign of infection in the lung.",
    clue: true,
    options: [
      { label: "Order a blood test to confirm", next: "blood" },
      { label: "I have enough — make the diagnosis", next: "diagnosis" }
    ]
  },

  blood: {
    text: "The blood test shows a high white blood cell count. The body is fighting a bacterial infection.",
    clue: true,
    options: [
      { label: "I have enough — make the diagnosis", next: "diagnosis" }
    ]
  },

  rushed: {
    text: "You prescribed antibiotics without a diagnosis. The patient feels a little better, but you do not actually know what was wrong — and the wrong antibiotic can do harm. Good doctors diagnose first.",
    options: [
      { label: "Go back and examine the patient properly", next: "start" }
    ]
  },

  diagnosis: {
    text: "Time to decide. Based on everything you found, what is your diagnosis?",
    options: [
      { label: "Pneumonia", next: "correct" },
      { label: "Common cold", next: "wrongCold" },
      { label: "Asthma", next: "wrongAsthma" }
    ]
  },

  correct: {
    text: "Correct — pneumonia. Fever, sharp chest pain, a shadow on the X-ray and a high white cell count all point to an infection of the lung.",
    ending: true,
    options: []
  },

  wrongCold: {
    text: "Not quite. A common cold does not cause sharp chest pain, and it does not leave a shadow on an X-ray. The evidence points to something deeper — pneumonia.",
    ending: true,
    options: []
  },

  wrongAsthma: {
    text: "Not quite. Asthma causes wheezing and breathlessness, not a 39°C fever with a shadow on the X-ray. The evidence points to pneumonia.",
    ending: true,
    options: []
  }
};

// ---- The game state ----
let cluesFound = new Set(); // which clue scenes we have already visited

// ---- Grab the pieces of the page we need ----
const sceneText = document.getElementById("sceneText");
const optionsBox = document.getElementById("options");
const resultBox = document.getElementById("result");
const clueCount = document.getElementById("clueCount");

// ---- Show one scene on the page ----
function showScene(key) {
  const scene = scenes[key];

  // If this scene contains a clue, record it (once only)
  if (scene.clue) {
    cluesFound.add(key);
    clueCount.textContent = cluesFound.size;
  }

  sceneText.textContent = scene.text;
  optionsBox.innerHTML = "";
  resultBox.textContent = "";

  // Build one button per choice
  scene.options.forEach(function (option) {
    const button = document.createElement("button");
    button.textContent = option.label;
    button.addEventListener("click", function () {
      showScene(option.next);
    });
    optionsBox.appendChild(button);
  });

  // If this is an ending scene, show the score
  if (scene.ending) {
    if (key === "correct") {
      if (cluesFound.size === 2) {
        resultBox.textContent = "Excellent — you gathered all the evidence before deciding. That is how good diagnosis works.";
      } else if (cluesFound.size === 1) {
        resultBox.textContent = "Good — right answer. Next time, gather both clues before deciding.";
      } else {
        resultBox.textContent = "Right answer, but you guessed. Gather the evidence first next time.";
      }
      resultBox.style.color = "#0b8043";
    } else {
      resultBox.textContent = "Tip: gather both clues (X-ray and blood test) before deciding. Restart and try again!";
      resultBox.style.color = "#ea4335";
    }
  }
}

// ---- Restart button ----
document.getElementById("restartBtn").addEventListener("click", function () {
  cluesFound = new Set();
  clueCount.textContent = "0";
  showScene("start");
});

// Start the game on the first scene
showScene("start");
