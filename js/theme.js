const toggleBtn = document.querySelector(".btn-theme-switch");
const root = document.documentElement;

if (localStorage.getItem("theme") === "light") {
    root.setAttribute("data-theme", "light");
}

toggleBtn.addEventListener("click", () => {
    const isLight = root.getAttribute("data-theme") === "light";
    if (isLight) {
        root.removeAttribute("data-theme");
        localStorage.setItem("theme", "dark");
    } else {
        root.setAttribute("data-theme", "light");
        localStorage.setItem("theme", "light");
    }
});

