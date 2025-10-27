const validNames = ["sam", "samantha", "sammy", "Sam", "Samantha"];
let playerName = "";
let noCount = 0;

// Cat state system
const catGif = document.getElementById("catGif");
const catStates = {
  idle: "https://media.giphy.com/media/v6aOjy0Qo1fIA/giphy.gif",
  shocked: "https://media.giphy.com/media/l1J9EdzfOSgfyueLm/giphy.gif",
  annoyed: "https://media.giphy.com/media/3oriO0OEd9QIDdllqo/giphy.gif",
  judging: "https://media.giphy.com/media/mlvseq9yvZhba/giphy.gif",
  happy: "https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif"
};

// Preload all GIFs to remove blur delay
Object.values(catStates).forEach(src => {
  const img = new Image();
  img.src = src;
});

const startBtn = document.getElementById("startBtn");
const usernameInput = document.getElementById("username");
const loginError = document.getElementById("loginError");
const stageLogin = document.getElementById("stageLogin");
const stageGame = document.getElementById("stageGame");
const question = document.getElementById("question");
const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const message = document.getElementById("message");

// Switch cat state
function setCat(state) {
  catGif.src = catStates[state] || catStates.idle;
}

// Reset cat to idle after short delay
function resetCat(delay = 1500) {
  setTimeout(() => setCat("idle"), delay);
}

// --- LOGIN ---
startBtn.addEventListener("click", () => {
  const name = usernameInput.value.trim().toLowerCase();
  if (validNames.includes(name)) {
    playerName = usernameInput.value.trim();
    stageLogin.classList.add("hidden");
    stageGame.classList.remove("hidden");
    question.textContent = `Hi po ${playerName}! Do you like my gift "meooww"? 🐾`;
    setCat("idle");
  } else {
    loginError.textContent = "😾 Access denied. Please use your real name 🥹";
    setCat("shocked");
    resetCat(2000);
  }
});

// --- NO BUTTON (tease logic) ---
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - 120);
  const y = Math.random() * (window.innerHeight - 120);
  noBtn.style.position = "absolute";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;

  noCount++;
  if (noCount <= 2) {
    message.textContent = "Hehe, you can’t escape me 😼";
    setCat("shocked");
  } else if (noCount <= 5) {
    message.textContent = "Still saying no, huh?";
    setCat("annoyed");
  } else {
    message.textContent = "Alright fine 😿";
    setCat("judging");
  }

  resetCat(2000);
});

// --- YES BUTTON (reaction logic) ---
yesBtn.addEventListener("click", () => {
  if (noCount === 0) {
    message.textContent = `You're too fast, I like to play more with you ${playerName}! click 'No' first 😼`;
    setCat("judging");
    resetCat(2000);
    return;
  }

  setCat("happy");
  stageGame.innerHTML = `
    <img src="${catStates.happy}" alt="happy cat">
    <h1>Yay! You love me, ${playerName}! 😻</h1>
    <p>It took you ${noCount} tries to admit it 😹</p>
    <button onclick="location.reload()">Play Again</button>
  `;
});