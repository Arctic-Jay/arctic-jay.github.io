// Renders project cards from data/projects.json.
// To add a project, add an entry to that file. No HTML editing needed.

const grid = document.getElementById("project-grid");
const modal = document.getElementById("prjModal");

function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  Object.assign(node, props);
  children.forEach((child) => node.append(child));
  return node;
}

let projects = [];

function renderProject(project, index) {
  const card = el("article", { className: "card prjCard" });
  card.dataset.index = index;

  if (project.image[0]) {
    card.append(el("img", {
      src: project.image[0],
      alt: project.imageAlt || `Screenshot of ${project.title}`,
      loading: "lazy",
    }));
  }

  const tags = el(
    "ul",
    { className: "tags" },
    (project.tags || []).map((tag) => el("li", { textContent: tag }))
  );

  const links = el("div", { className: "card-links" });
  if (project.repo) {
    links.append(el("a", { href: project.repo, textContent: "Source", rel: "noopener" }));
  }
  if (project.demo) {
    links.append(el("a", { href: project.demo, textContent: "Live demo", rel: "noopener" }));
  }

  card.append(
    el("div", { className: "card-body" }, [
      el("div", { className: "card-title-row" }, [
        el("h3", { textContent: project.title }),
        el("span", { className: `status-bubble ${project.status}`, textContent: project.status }),
      ]),
      el("p", { textContent: project.shortDescription }),
      tags,
      links,
    ])
  );

  return card;
}



const prjTitle = document.getElementById("mpTitle");
const prjInfo = document.getElementById("mpInfo");

async function openProjectInDepth(project) {

  prjInfo.innerHTML = "";

  const tags = el(
    "ul",
    { className: "tags" },
    (project.tags || []).map((tag) => el("li", { textContent: tag }))
  );

  const links = el("div", { className: "card-links" });
  if (project.repo) {
    links.append(el("a", { href: project.repo, textContent: "Source", rel: "noopener" }));
  }
  if (project.demo) {
    links.append(el("a", { href: project.demo, textContent: "Live demo", rel: "noopener" }));
  }

  const desc = el("div", { innerHTML: "<b style='color: #5eead5e7'>Description:</b>" },
    (project.description || []).map((paragraph) => el("p", { textContent: paragraph }))
  )

  prjInfo.append(el("div", { className: "modal-header" }, [
    el("span", { id: "mClose", className: "close", innerHTML: '&times;' }),
    el("h2", { style: "margin-bottom: 8px;", textContent: project.title }),
    el("p", { style: "margin-bottom: 8px; color: var(--muted);", textContent: project.type })
  ]));

  if (project.image[0]) {
    project.image.forEach((image) => {
      prjInfo.append(el("img", {
        src: image,
        alt: project.imageAlt || `Screenshot of ${project.title}`,
        loading: "lazy",
        className: "modal-img",
      }));
    })
  }

  prjInfo.append(el("div", { className: "modal-body" }, [
    el("p", { innerHTML: `<b style='color: #5eead5e7'>Goal / Objective:</b> ${project.goal}` }),
    el("p", { innerHTML: `<b style='color: #5eead5e7'>Role:</b> ${project.role}` }),
    desc,
  ]));

  prjInfo.append(el("div", { className: "modal-footer" }, [
    tags,
    links,
  ]));

  modal.style.display = "block";

  const mdClose = document.getElementById("mClose");

  // When the user clicks on <span> (x), close the modal
  mdClose.onclick = function () {
    modal.style.display = "none";
  }

  document.querySelectorAll('.modal-img').forEach(img => {
    img.addEventListener('click', () => {
      img.classList.toggle('enlarged');
    });
  });
}

async function loadProjects() {
  try {
    const response = await fetch("data/projects.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    projects = await response.json();

    grid.replaceChildren(...projects.map(renderProject));
    if (projects.length === 0) {
      grid.textContent = "Projects coming soon.";
    }
  } catch (error) {
    console.error("Could not load projects:", error);
    grid.textContent = "Couldn't load projects right now.";
  }
}

grid.addEventListener("click", (event) => {
  // Let the Source / Live demo links work normally
  if (event.target.closest("a")) return;

  const card = event.target.closest(".card");
  if (!card || !grid.contains(card)) return;

  const project = projects[Number(card.dataset.index)];
  openProjectInDepth(project); // your existing modal code
});

// When the user clicks anywhere outside of the modal, close it
window.onclick = function (event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}

loadProjects();
