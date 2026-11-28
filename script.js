const filterButtons = document.querySelectorAll(".filter-button");
const placeCards = document.querySelectorAll(".place-card");
const searchInput = document.querySelector("#place-search");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

let activeFilter = "todos";

function updatePlaces() {
  const searchTerm = searchInput.value.trim().toLocaleLowerCase("es");
  let visibleCount = 0;

  placeCards.forEach((card) => {
    const matchesCategory =
      activeFilter === "todos" || card.dataset.category === activeFilter;
    const matchesSearch = card.dataset.name
      .toLocaleLowerCase("es")
      .includes(searchTerm);
    const isVisible = matchesCategory && matchesSearch;

    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  resultsCount.textContent = `Mostrando ${visibleCount} ${visibleCount === 1 ? "lugar" : "lugares"}`;
  emptyState.hidden = visibleCount > 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;

    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });

    updatePlaces();
  });
});

searchInput.addEventListener("input", updatePlaces);

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Abrir menú" : "Cerrar menú");
  mainNav.classList.toggle("is-open", !isExpanded);
});

mainNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
    mainNav.classList.remove("is-open");
  }
});
