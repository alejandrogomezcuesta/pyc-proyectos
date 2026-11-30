const projectGrid = document.querySelector("#project-grid");
const projectCount = document.querySelector("#project-count");

function renderProjects(projects) {
  projectCount.textContent = String(projects.length).padStart(2, "0");

  for (const [index, project] of projects.entries()) {
    const card = document.createElement("a");
    const titleText = project.titulo || "Título por añadir";
    card.className = "project-card";
    card.href = `./jugar.html?dir=${encodeURIComponent(project.dir)}`;
    card.setAttribute("aria-label", `Jugar a ${titleText}, de ${project.alumno}`);

    const topLine = document.createElement("div");
    topLine.className = "card-topline";
    topLine.innerHTML = `<span>PROYECTO ${String(index + 1).padStart(2, "0")}</span><span class="card-status">DISPONIBLE</span>`;

    const icon = document.createElement("span");
    icon.className = "game-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = index % 2 === 0 ? "✦" : "✧";

    const title = document.createElement("h3");
    title.textContent = titleText;

    const description = document.createElement("p");
    description.textContent = project.descripcion;

    const student = document.createElement("p");
    student.textContent = `Por ${project.alumno}`;

    const arrow = document.createElement("span");
    arrow.className = "card-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";

    card.append(topLine, icon, title);
    if (project.descripcion) {
      card.append(description);
    }
    card.append(student, arrow);
    projectGrid.append(card);
  }
}

async function loadProjects() {
  try {
    const response = await fetch("./juegos.json");
    if (!response.ok) {
      throw new Error(`No se pudo cargar juegos.json (${response.status})`);
    }

    const projects = await response.json();
    if (!Array.isArray(projects) || projects.some((project) =>
      typeof project.dir !== "string" ||
      typeof project.titulo !== "string" ||
      typeof project.descripcion !== "string" ||
      typeof project.alumno !== "string"
    )) {
      throw new TypeError("El formato de juegos.json no es válido");
    }

    renderProjects(projects);
  } catch (error) {
    console.error("Error al cargar los juegos:", error);
    projectGrid.textContent = "No se pudieron cargar los juegos. Revisa el archivo juegos.json.";
  }
}

loadProjects();
