const searchInput = document.querySelector("#project-search-input");
const projectCards = Array.from(document.querySelectorAll("[data-project]"));
const resultCount = document.querySelector("#project-result-count");
const emptyMessage = document.querySelector("#project-empty");

function normalizeText(text) {
    return text
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}

function filterProjects() {
    const query = normalizeText(searchInput.value.trim());
    let visibleCount = 0;

    projectCards.forEach((card) => {
        const matches = normalizeText(card.textContent).includes(query);
        card.hidden = !matches;

        if (matches) {
            visibleCount += 1;
        }
    });

    resultCount.textContent = `${visibleCount} projet${visibleCount === 1 ? "" : "s"} affiché${visibleCount === 1 ? "" : "s"}`;
    emptyMessage.hidden = visibleCount > 0;
}

searchInput.addEventListener("input", filterProjects);
