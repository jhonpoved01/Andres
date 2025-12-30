// Nombre dinámico
const nombre = "Cristian Andrés  Llanes Poveda";
document.getElementById("nombre").textContent = nombre;

// Mensaje con escritura
const mensaje = `Hoy cumples 17 años y, aunque no siempre he podido estar presente en tu crecimiento por motivos de la vida, quiero que nunca olvides cuánto te amo, hermano. A pesar de la distancia, siempre pienso en ti y estoy profundamente orgulloso de la persona en la que te estás convirtiendo. Sé que ya no eres aquel niño al que abracé hace siete años en la casa de mi tío, sé que has crecido, pero para mí siempre serás el niño de la familia. Siempre serás mi niño. Te amo mucho, hermano 💙`;

let index = 0;
function escribirTexto() {
    if (index < mensaje.length) {
        document.getElementById("texto-escritura").textContent += mensaje.charAt(index);
        index++;
        setTimeout(escribirTexto, 40);
    }
}

// Iniciar celebración
function iniciarCelebracion() {
    document.getElementById("musica").play();
    escribirTexto();
    lanzarConfeti();
}

// Confeti
function lanzarConfeti() {
    const canvas = document.getElementById("confetti");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const confetis = Array.from({ length: 200 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 6 + 2,
        d: Math.random() * 4 + 1,
        color: `hsl(${Math.random() * 360}, 100%, 50%)`
    }));

    function animar() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confetis.forEach(c => {
            ctx.beginPath();
            ctx.fillStyle = c.color;
            ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
            ctx.fill();
            c.y += c.d;
            if (c.y > canvas.height) c.y = -10;
        });
        requestAnimationFrame(animar);
    }

    animar();
}

// Modal con slider
const modal = document.getElementById("modal");
const modalImg = document.getElementById("imgModal");
const cerrar = document.querySelector(".cerrar");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
const imagenes = document.querySelectorAll(".galeria img");

let indiceActual = 0;

imagenes.forEach((img, index) => {
    img.addEventListener("click", () => {
        modal.style.display = "flex";
        modalImg.src = img.src;
        indiceActual = index;
    });
});

cerrar.onclick = () => modal.style.display = "none";

function mostrarImagen(index) {
    if (index < 0) index = imagenes.length - 1;
    if (index >= imagenes.length) index = 0;
    indiceActual = index;
    modalImg.src = imagenes[indiceActual].src;
}

prev.onclick = (e) => {
    e.stopPropagation();
    mostrarImagen(indiceActual - 1);
};

next.onclick = (e) => {
    e.stopPropagation();
    mostrarImagen(indiceActual + 1);
};

// Teclado
document.addEventListener("keydown", (e) => {
    if (modal.style.display === "flex") {
        if (e.key === "ArrowLeft") mostrarImagen(indiceActual - 1);
        if (e.key === "ArrowRight") mostrarImagen(indiceActual + 1);
        if (e.key === "Escape") modal.style.display = "none";
    }
});

// Swipe móvil
let startX = 0;

modalImg.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
});

modalImg.addEventListener("touchend", (e) => {
    const endX = e.changedTouches[0].clientX;
    if (startX - endX > 50) mostrarImagen(indiceActual + 1);
    if (endX - startX > 50) mostrarImagen(indiceActual - 1);
});
