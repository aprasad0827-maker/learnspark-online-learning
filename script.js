// Mobile menu: show or hide the links when the button is clicked
const toggle = document.querySelector(".nav-toggle");
const menu = document.getElementById("menu");

toggle.addEventListener("click", function () {
  const isOpen = menu.classList.toggle("open"); // add or remove the "open" class
  toggle.setAttribute("aria-expanded", isOpen); // tell screen readers the state
});
