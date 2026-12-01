const popover1 = document.getElementById('prj-info-bubble');
const popover2 = document.getElementById('skill-info-bubble');
let hideTimer;

popover1.addEventListener('toggle', (event) => {
    if (event.newState === 'open') {
        // Clear any existing timer if triggered multiple times
        clearTimeout(hideTimer);

        hideTimer = setTimeout(() => {
            popover1.hidePopover();
        }, 3000);
    }
});

popover2.addEventListener('toggle', (event) => {
    if (event.newState === 'open') {
        // Clear any existing timer if triggered multiple times
        clearTimeout(hideTimer);

        hideTimer = setTimeout(() => {
            popover2.hidePopover();
        }, 4000);
    }
});

function renderExperience(experience) {
    const card = el("article", { className: "card", style: "margin: 10px;" });

    const desc = el("div", {},
    (experience.description || []).map((paragraph) => el("p", { textContent: paragraph }))
  )

    card.append(
        el("div", { className: "card-body" }, [
            el("div", { className: "card-title-row" }, [
                el("h3", { textContent: experience.name }),
                el("span", {className: "exp-dur", textContent: experience.duration}),
            ]),
            el("p", { style: "color: #5eead594;", textContent: experience.type}),
            desc,
        ])
    );

    return card;
}

const exp = document.getElementById("experience");
let experiences = [];

async function loadProjects() {
    try {
        const response = await fetch("data/experience.json");
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        experiences = await response.json();

        exp.append(...experiences.map(renderExperience));

    } catch (error) {
        console.error("Could not load projects:", error);
    }
}

loadProjects();




// Footer year
document.getElementById("year").textContent = new Date().getFullYear();