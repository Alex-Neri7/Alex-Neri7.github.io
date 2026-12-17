const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector("#nav-menu");
const navLinks = document.querySelectorAll(".nav-bar__item");
const header = document.querySelector(".header");

/* Centraliza el cierre del menú móvil y mantiene sincronizados los atributos aria para lectores de pantalla y CSS */
const closeMenu = () => {
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Abrir menú de navegación");
};

navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute(
        "aria-label",
        isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
    );
});

/* Cierra el menú al navegar a una sección para no cubrir el contenido en móvil */
navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
});

/* Cierra el menú si el usuario hace clic o toca fuera del encabezado */
document.addEventListener("click", (event) => {
    if (navMenu.classList.contains("is-open") && !header.contains(event.target)) {
        closeMenu();
    }
});

/* Permite cerrar con Escape y devuelve el foco al botón para mantener la navegación por teclado */
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        closeMenu();
        navToggle.focus();
    }
});
