// Función para crear corazones y animarlos
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.textContent = '❤️';

    // Posición horizontal aleatoria dentro del ancho de la ventana
    heart.style.left = Math.random() * window.innerWidth + 'px';

    // Duración aleatoria para la animación (5 a 8 segundos)
    heart.style.animationDuration = (5 + Math.random() * 3) + 's';

    document.body.appendChild(heart);

    // Quitar el corazón después de que termine la animación para no llenar la página
    heart.addEventListener('animationend', () => {
        heart.remove();
    });
}

// Crear un corazón cada 400ms
setInterval(createHeart, 400);

// Opcional: reproducir música al cargar la página
window.onload = function() {
    const audio = new Audio('https://www.bensound.com/bensound-music/bensound-sunny.mp3'); // música gratis de ejemplo
    audio.loop = true;
    audio.volume = 0.3;
    audio.play().catch(() => {
        // Si el navegador bloquea la reproducción automática, no pasa nada
        console.log('La reproducción automática fue bloqueada');
    });
};
