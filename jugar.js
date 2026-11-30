const gameTitle = document.querySelector("#game-title");
const gameFrame = document.querySelector("#game-frame");
const playerStatus = document.querySelector("#player-status");

async function loadGame() {
  try {
    const dir = new URLSearchParams(window.location.search).get("dir");
    if (!dir || !/^[a-z0-9-]+$/.test(dir)) {
      throw new Error("No se ha indicado un juego válido.");
    }

    const response = await fetch("./juegos.json");
    if (!response.ok) {
      throw new Error(`No se pudo cargar juegos.json (${response.status})`);
    }

    const projects = await response.json();
    if (!Array.isArray(projects)) {
      throw new TypeError("El formato de juegos.json no es válido");
    }

    const project = projects.find((item) => item.dir === dir);
    if (!project) {
      throw new Error("No se encontró ese juego en juegos.json.");
    }

    const title = project.titulo || "Título por añadir";
    gameTitle.textContent = title;
    gameFrame.title = `Juego: ${title}`;
    gameFrame.src = `./${encodeURIComponent(project.dir)}/index.html`;
    gameFrame.hidden = false;
    playerStatus.hidden = true;
    document.title = `${title} — Arcade de clase`;
  } catch (error) {
    console.error("Error al abrir el juego:", error);
    playerStatus.textContent = `${error.message} Vuelve al menú principal para elegir otro.`;
  }
}

loadGame();
