const toggleBtn = document.querySelector(".btn-theme-switch");
const root = document.documentElement;

/*se detecta si el tema guardado es claro y guarda light en data-theme y se lo asigna  a root*/
if (localStorage.getItem("theme") === "light") {
    root.setAttribute("data-theme", "light");
}

/*si al dar clic al btn root tiene light, quita data-theme de root y lo deja default (modo oscuro), si no le asigna data-them con el valor light a root*/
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

