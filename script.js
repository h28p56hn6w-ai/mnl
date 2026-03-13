const musica = document.getElementById('miMusica');
const boton = document.getElementById('btnMusica');

// Función para intentar reproducir
function reproducir() {
    musica.play().then(() => {
        console.log("Reproduciendo...");
        // Si logramos reproducir, ocultamos el botón
        boton.style.display = 'none';
    }).catch(error => {
        console.log("El navegador bloqueó el audio inicial: ", error);
    });
}

// Escuchar el clic en el botón
boton.addEventListener('click', reproducir);

// También intentar reproducir al tocar cualquier parte de la pantalla
document.addEventListener('click', reproducir, { once: true });