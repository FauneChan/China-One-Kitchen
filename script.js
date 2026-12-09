const menuButton = document.getElementById("menuButton");
const menu = document.getElementById("menu");

function setMenuOpen(isOpen) {
  menu.style.display = isOpen ? "grid" : "none";
  menuButton.setAttribute("aria-expanded", String(isOpen));
}

setMenuOpen(false);

menuButton.addEventListener("click", function () {
  const isOpen = menu.style.display === "grid";
  setMenuOpen(!isOpen);
});

menu.addEventListener("click", function () {
  setMenuOpen(false);
});