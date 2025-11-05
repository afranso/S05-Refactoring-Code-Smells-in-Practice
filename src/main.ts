// CMPM 121 Smelly Code Activity

let counter = 0;

const ID_INCREMENT = "increment";
const ID_COUNTER = "counter";
const ID_DECREMENT = "dec";
const ID_RESET = "reset";
const HEADING_TEXT = "CMPM 121 Project";

function setup(): void {
  document.body.innerHTML = `
    <h1>${HEADING_TEXT}</h1>
    <p>Counter: <span id="${ID_COUNTER}">0</span></p>
    <button id="${ID_INCREMENT}">Click Me!</button>
    <button id="${ID_DECREMENT}">Decrement</button>
    <button id="${ID_RESET}">Reset</button>
  `;

  const incrementButton = document.getElementById(ID_INCREMENT) as
    | HTMLButtonElement
    | null;
  const decrementButton = document.getElementById(ID_DECREMENT) as
    | HTMLButtonElement
    | null;
  const resetButton = document.getElementById(ID_RESET) as
    | HTMLButtonElement
    | null;
  const counterDisplay = document.getElementById(ID_COUNTER) as
    | HTMLSpanElement
    | null;

  if (!incrementButton || !decrementButton || !resetButton || !counterDisplay) {
    return;
  }

  const safeCounterDisplay = counterDisplay;

  function updateCounterDisplay(): void {
    safeCounterDisplay.textContent = `${counter}`;
    document.title = "Clicked " + counter;
    document.body.style.backgroundColor = counter % 2 ? "pink" : "lightblue";
  }

  incrementButton.addEventListener("click", () => {
    counter++;
    updateCounterDisplay();
  });

  decrementButton.addEventListener("click", () => {
    counter--;
    updateCounterDisplay();
  });

  resetButton.addEventListener("click", () => {
    counter = 0;
    updateCounterDisplay();
  });
}

function start(): void {
  setup();
}

start();
