// Wait for DOM to fully load
document.addEventListener("DOMContentLoaded", () => {

  // === TERMINAL ===
  const terminal = document.getElementById("fake-terminal");
  const terminalInput = document.getElementById("terminal-input");
  const terminalOutput = document.getElementById("terminal-output");

  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "e") {
      terminal.classList.remove("hidden");
      document.body.classList.add("terminal-active");

      terminalOutput.innerHTML =
        "Initializing system...\nAccess granted.\nType 'help' to begin.\n\n";

      terminalInput.focus();
    }
  });

  terminalInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      const command = terminalInput.value.trim().toLowerCase();
      print(`> ${command}`);

      switch (command) {
        case "help":
          print("help | whoami | motivate | clear | exit");
          break;

        case "whoami":
          print("You are root of all problems and solutions.");
        print("You are the main() function of your life.");
        print("You are a pointer, moving through dynamic memory called existence.");
        print("You are 01111001 01101111 01110101 (that's 'you' in binary).");
        print("You are the sudo of your own universe. 🛡️");
        break;

        case "motivate":
          print("Keep going. Bugs fear you. Deadlines respect you.");
        break;

        case "clear":
          terminalOutput.innerHTML = "";
          break;

        case "exit":
          terminal.classList.add("hidden");
          document.body.classList.remove("terminal-active");
          break;

        default:
          print(`Command not found: ${command}`);
      }

      terminalOutput.scrollTop = terminalOutput.scrollHeight;
      terminalInput.value = "";
    }
  });

  function print(text) {
    terminalOutput.innerHTML += text + "\n";
  }

  // === MATRIX ===
  const canvas = document.getElementById("matrix");
  const ctx = canvas.getContext("2d");

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  const letters = "01";
  const fontSize = 16;
  let columns = Math.floor(canvas.width / fontSize);
  let drops = Array(columns).fill(1);

  function drawMatrix() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#00ff88"; // brighter green
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
      const text = letters[Math.floor(Math.random() * letters.length)];
      ctx.fillText(text, i * fontSize, drops[i] * fontSize);

      if (drops[i] * fontSize > canvas.height && Math.random() > 0.97) {
        drops[i] = 0;
      }

      drops[i]++;
    }
  }

  setInterval(drawMatrix, 40);
});