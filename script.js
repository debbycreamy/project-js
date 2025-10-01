let check = document.querySelector(".chk");
let msg = document.querySelector(".msg");
let scoreEl = document.querySelector(".score");
let hscoreEl = document.querySelector(".hscore");
let restart = document.querySelector(".btn-again");
let inputBox = document.querySelector(".type-box");

let secretNumber;
let attempts;
let bestScore = Infinity;
let maxAttempts = 5; // 🔥 Always 5 tries

function startGame() {
  secretNumber = Math.floor(Math.random() * 20) + 1; // 1–20
  console.log("Secret number is:", secretNumber); // For testing
  attempts = 0;
  scoreEl.innerHTML = `Attempts: ${attempts} / ${maxAttempts}`;
  msg.innerHTML = "🧠 <b>Start guessing...</b>";
  inputBox.value = "";
  inputBox.disabled = false;
  check.disabled = false;
}

function endGame(message) {
  msg.innerHTML = message;
  inputBox.disabled = true;
  check.disabled = true;
}

function checkGuess() {
  let guess = Number(inputBox.value);

  if (isNaN(guess) || guess === "") {
    msg.innerHTML = "<b>⚠️ Please enter a valid number</b>";
    return;
  }

  attempts++;
  scoreEl.innerHTML = `Attempts: ${attempts} / ${maxAttempts}`;

  if (guess === secretNumber) {
    endGame(`<b>✅ Correct Guess!! 🎉 The number was ${secretNumber}</b>`);

    // Update best score (fewest attempts)
    if (attempts < bestScore) {
      bestScore = attempts;
      hscoreEl.innerHTML = bestScore;
    }
    return;
  }

  if (attempts >= maxAttempts) {
    endGame(`<b>❌ Out of attempts! The number was ${secretNumber}</b>`);
    return;
  }

  if (guess > secretNumber) {
    msg.innerHTML = "<b>📈 Too high</b>";
  } else {
    msg.innerHTML = "<b>📉 Too low</b>";
  }
}

// Event Listeners
check.addEventListener("click", checkGuess);
restart.addEventListener("click", startGame);

document.addEventListener("keypress", (e) => {
  if (e.key === "Enter" && !check.disabled) {
    checkGuess();
  }
});

// Start game initially
startGame();
