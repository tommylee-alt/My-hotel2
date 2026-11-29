const header = document.querySelector(".site-header");
const menuToggle = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#main-navigation");

if (!(header instanceof HTMLElement) || !(menuToggle instanceof HTMLButtonElement) || !(navigation instanceof HTMLElement)) {
    throw new Error("The site navigation controls could not be found.");
}

header.classList.add("has-menu-toggle");

function setMenuOpen(isOpen) {
    header.classList.toggle("is-nav-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
}

menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

navigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
        setMenuOpen(false);
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menuToggle.focus();
    }
});
