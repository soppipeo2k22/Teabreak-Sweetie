"use strict";

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

function setMenuOpen(isOpen) {
    navigation.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Đóng menu" : "Mở menu"
    );
    menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
}

menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("click", event => {
    if (!navigation.contains(event.target) &&
        !menuToggle.contains(event.target)) {
        setMenuOpen(false);
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        setMenuOpen(false);
    }
});
