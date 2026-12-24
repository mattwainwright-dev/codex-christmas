const tree = document.getElementById("tree");
const snow = document.getElementById("snow");
const runButton = document.getElementById("run-christmas");
const terminalButton = document.getElementById("terminal-trigger");
const terminal = document.getElementById("terminal");
const finalMessage = document.getElementById("final-message");
const christmasMusic = document.getElementById("christmas-music");
const musicToggle = document.getElementById("music-toggle");

tree.innerHTML = `
  <div class="tree-scene">
    <img src="christmas-tree.png"
         alt="CodeX Christmas tree"
         id="real-tree">

    <svg class="tree-overlay"
         viewBox="0 0 100 100"
         preserveAspectRatio="none"
         aria-hidden="true">

      <path id="pulse-swirl"
            d="M 25 63
               C 18 67, 30 69, 40 67
               M 48 66
               Q 58 65, 64 63
               M 72 60
               C 84 54, 65 52, 51 50
               M 39 48
               C 29 46, 28 45, 34 43
               M 42 40
               C 55 38, 66 34, 60 32"
            pathLength="1" />

      <path id="gift-ecg"
            d="M 41 85 H 46
               L 47 84 L 48 86
               L 50 81 L 51 88
               L 53 83 L 54 85 H 59" />
    </svg>
  </div>
`;
function lightTree() {
  tree.classList.add("christmas-running");
  runButton.textContent = "✓ Christmas running!";

  christmasMusic.volume = 0.4;
  musicToggle.hidden = false;
  christmasMusic.play().catch(console.error);
}

function createSnow(amount) {
  for (let i = 0; i < amount; i++) {
    const flake = document.createElement("span");

    flake.className = "snowflake";
    flake.textContent = "❄";
    flake.style.left = Math.random() * 100 + "%";
    flake.style.fontSize = 5 + Math.random() * 15 + "px";
    flake.style.opacity = 0.3 + Math.random() * 0.7;
    flake.style.animationDuration = 6 + Math.random() * 10 + "s";
    flake.style.animationDelay = -Math.random() * 14 + "s";

    snow.appendChild(flake);
  }
}

createSnow(50);

runButton.addEventListener("click", lightTree);

terminalButton.addEventListener("click", () => {
  terminalButton.disabled = true;
  terminal.hidden = false;

  const lines = [
    "> Initializing holiday.exe...",
    "> Checking CodeX family...",
    "> Compiling Christmas spirit...",
    "> Debugging the naughty list...",
    "> Running holiday tests...",
    "",
    "✓ Happiness",
    "✓ Friendship",
    "✓ Perseverance",
    "✓ Christmas spirit",
    "",
    "4 passed, 0 failed.",
    "",
    "> Merry Christmas, Developers!",
    "> See you January 4th!",
  ];

  lines.forEach((line, index) => {
    setTimeout(() => {
      terminal.textContent += line + "\n";

      if (index === lines.length - 1) {
        lightTree();
        createSnow(40);
        finalMessage.hidden = false;
      }
    }, index * 350);
  });
});

musicToggle.addEventListener("click", () => {
  christmasMusic.muted = !christmasMusic.muted;

  musicToggle.textContent = christmasMusic.muted ? "🔇" : "🔊";

  musicToggle.setAttribute(
    "aria-label",
    christmasMusic.muted ? "Unmute music" : "Mute music"
  );
});