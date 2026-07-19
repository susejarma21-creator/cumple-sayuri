// BOTÓN ABRIR REGALO

const boton = document.getElementById("abrirBtn");
const contenido = document.getElementById("contenido");

boton.addEventListener("click", () => {
    contenido.scrollIntoView({
        behavior: "smooth"
    });
});


// CONTADOR

const fechaInicio = new Date("March 12, 2026 17:00:00");

function actualizarContador() {

    const ahora = new Date();

    const diferencia = ahora - fechaInicio;

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));

    const horas = Math.floor(
        (diferencia % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutos = Math.floor(
        (diferencia % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const segundos = Math.floor(
        (diferencia % (1000 * 60))
        / 1000
    );

    document.getElementById("contador").innerHTML =

        `
        💗 ${dias} días <br>
        ⏰ ${horas} horas <br>
        🌸 ${minutos} minutos <br>
        ✨ ${segundos} segundos
        `;
}

setInterval(actualizarContador, 1000);

actualizarContador();


// CORAZONES FLOTANTES

function crearCorazon() {

    const corazon = document.createElement("div");

    corazon.innerHTML = "💗";

    corazon.style.position = "fixed";
    corazon.style.left = Math.random() * window.innerWidth + "px";
    corazon.style.top = window.innerHeight + "px";
    corazon.style.fontSize = (20 + Math.random() * 25) + "px";
    corazon.style.pointerEvents = "none";
    corazon.style.zIndex = "999";

    document.body.appendChild(corazon);

    let posicion = window.innerHeight;

    const animacion = setInterval(() => {

        posicion -= 2;

        corazon.style.top = posicion + "px";

        if (posicion < -50) {

            clearInterval(animacion);

            corazon.remove();
        }

    }, 20);
}

setInterval(crearCorazon, 700);