const cartCount = document.getElementById("cartCount");
const toast = document.getElementById("toast");
let cartItems = 0;

document.querySelectorAll(".add-to-cart").forEach((button) => {
  button.addEventListener("click", () => {
    cartItems += 1;
    cartCount.textContent = cartItems;
    toast.textContent = `${button.dataset.title || "Artwork"} added to your bag`;
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 2200);
  });
});

document.querySelectorAll(".save-button").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("saved");
    button.setAttribute("aria-pressed", button.classList.contains("saved"));
  });
});

document.querySelectorAll(".category-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelector(".category-chip.active")?.classList.remove("active");
    chip.classList.add("active");
    const category = chip.dataset.category;
    document.querySelectorAll(".art-card").forEach((card) => {
      card.classList.toggle("hidden", category !== "All" && card.dataset.category !== category);
    });
  });
});

const searchOverlay = document.getElementById("searchOverlay");
const searchInput = document.getElementById("searchInput");
document.getElementById("searchButton").addEventListener("click", () => {
  searchOverlay.classList.add("open");
  searchOverlay.setAttribute("aria-hidden", "false");
  searchInput.focus();
});
document.getElementById("searchClose").addEventListener("click", () => {
  searchOverlay.classList.remove("open");
  searchOverlay.setAttribute("aria-hidden", "true");
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    searchOverlay.classList.remove("open");
    searchOverlay.setAttribute("aria-hidden", "true");
  }
});
