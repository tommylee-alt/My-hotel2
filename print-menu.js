const printMenuButton = document.querySelector("#print-menu");
const menuCategories = Array.from(document.querySelectorAll("#menu details"));
let previousOpenStates;

if (!(printMenuButton instanceof HTMLButtonElement)) {
    throw new Error("The print menu button could not be found.");
}

window.addEventListener("beforeprint", () => {
    previousOpenStates = menuCategories.map((category) => category.open);
    menuCategories.forEach((category) => {
        category.open = true;
    });
});

window.addEventListener("afterprint", () => {
    if (!previousOpenStates) {
        return;
    }

    menuCategories.forEach((category, index) => {
        category.open = previousOpenStates[index];
    });
    previousOpenStates = undefined;
});

printMenuButton.addEventListener("click", () => {
    window.print();
});
