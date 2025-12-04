// Selecciona todos los enlaces del menú
const links = document.querySelectorAll("nav ul li a");

// Selecciona todas las secciones de contenido
const sections = document.querySelectorAll("section");

// Recorre cada enlace del menú
links.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();

        // Obtiene el ID al que debe ir
        const target = link.getAttribute("href").substring(1);

        // Oculta todas las secciones
        sections.forEach(sec => sec.style.display = "none");

        // Muestra solamente la sección correspondiente
        document.getElementById(target).style.display = "block";

        // Marca el enlace activo
        links.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
    });
});

// Mostrar la sección de inicio al cargar
document.getElementById("inicio").style.display = "block";


// ===== CARRUSEL =====
let indice = 0;
let intervalo;

// Función para mover el carrusel
function moverCarrusel(direccion = 1) {
    const imagenes = document.querySelectorAll('.carrusel-imagenes img');
    const total = imagenes.length;

    indice += direccion;

    if (indice < 0) indice = total - 1;
    if (indice >= total) indice = 0;

    document.querySelector('.carrusel-imagenes').style.transform =
        `translateX(-${indice * 100}%)`;
}

// Botones manuales
document.getElementById("next").onclick = () => {
    moverCarrusel(1);
    reiniciarAuto();
};

document.getElementById("prev").onclick = () => {
    moverCarrusel(-1);
    reiniciarAuto();
};

// Carrusel automático cada 3 segundos
function iniciarAuto() {
    intervalo = setInterval(() => {
        moverCarrusel(1);
    }, 3000); // 3 segundos
}

// Reiniciar cuando se oprime un botón
function reiniciarAuto() {
    clearInterval(intervalo);
    iniciarAuto();
}

// Iniciar carrusel al cargar la página
window.onload = iniciarAuto;


