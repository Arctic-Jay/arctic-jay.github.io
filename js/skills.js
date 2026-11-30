

const sGrid = document.getElementById("skill-grid");

function el(tag, props = {}, children = []) {
    const node = document.createElement(tag);
    Object.assign(node, props);
    children.forEach((child) => node.append(child));
    return node;
}

function renderSkill(skill) {
    const card = el("article", { className: "card" });

    const sList = el(
        "ul",
        { className: "skills" },
        (skill.skills).map((sk) => el("li", {}, [
            el("span", {className: "skLevel", textContent: sk.level === 1 ? "Beginner" : sk.level === 2 ? "Intermediate" : sk.level === 3 ? "Advanced" : sk.level === 4 ? "Expert" : ""}),
            el("p", {textContent: sk.name})
        ]))
    );

    card.append(
        el("div", { className: "card-body" }, [
            el("h3", { textContent: skill.name }),
            sList
        ])
    );

    return card;
}

async function loadSkills() {
    try {
        const response = await fetch("data/technicalSkills.json");
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        skills = await response.json();

        sGrid.replaceChildren(...skills.map(renderSkill));
        
    } catch (error) {
        console.error("Could not load skill list:", error);
        sGrid.textContent = "Couldn't load skills right now.";
    }
}

loadSkills();