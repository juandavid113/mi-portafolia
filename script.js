/* ============================================================
   PORTAFOLIO I.V.U. - Juan David Puerta Prado
   script.js  |  Interactividad con JavaScript
   ============================================================ */

/* ---------- 1. NAVEGACIÓN ENTRE VISTAS ---------- */

var vistaActual = "inicio";

function irA(destino) {
    var mapa = {
        inicio: "vista-principal",
        clases: "vista-clases",
        actividades: "vista-actividades",
        fuentes: "vista-principal"
    };
    var idDestino = mapa[destino] || "vista-principal";

    document.querySelectorAll(".vista").forEach(function (vista) {
        vista.classList.toggle("oculto", vista.id !== idDestino);
    });

    document.querySelectorAll(".menu-enlace").forEach(function (enlace) {
        enlace.classList.toggle("activo", enlace.dataset.vista === destino);
    });

    vistaActual = destino;
    document.getElementById("btn-flotante").classList.remove("visible");

    if (destino === "fuentes") {
        setTimeout(function () {
            document.getElementById("fuentes").scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
    } else {
        window.scrollTo(0, 0);
    }

    cerrarPanel();
    reproducirSonido();
}

/* ---------- 2. MODAL (FICHAS Y FOTOS) ---------- */

var modal = document.getElementById("modal-tarjeta");
var contenidoModal = document.getElementById("contenido-modal");
var cuerpoModal = document.getElementById("modal-cuerpo");
var ultimoFoco = null;

function abrirModal(tarjeta) {
    ultimoFoco = document.activeElement;
    contenidoModal.classList.remove("modal-foto");
    cuerpoModal.innerHTML = tarjeta.innerHTML;
    modal.classList.add("abierto");
    document.body.classList.add("sin-scroll");
    document.querySelector(".boton-cerrar").focus();
}

function abrirModalFoto(boton) {
    var imagen = boton.querySelector("img");
    if (!imagen) { return; }

    ultimoFoco = document.activeElement;
    contenidoModal.classList.add("modal-foto");
    cuerpoModal.innerHTML =
        '<img src="' + imagen.src + '" alt="' + (imagen.alt || "Imagen ampliada") + '">';
    modal.classList.add("abierto");
    document.body.classList.add("sin-scroll");
    document.querySelector(".boton-cerrar").focus();
}

function cerrarModal() {
    if (!modal.classList.contains("abierto")) { return; }
    modal.classList.remove("abierto");
    contenidoModal.classList.remove("modal-foto");
    cuerpoModal.innerHTML = "";
    document.body.classList.remove("sin-scroll");
    if (ultimoFoco) {
        ultimoFoco.focus();
        ultimoFoco = null;
    }
}

modal.addEventListener("click", function (evento) {
    if (evento.target === modal) { cerrarModal(); }
});

/* ---------- 3. PANEL DE AJUSTES ---------- */

var panelLateral = document.getElementById("panel-lateral");
var btnEngranaje = document.getElementById("btn-engranaje");

function abrirPanel() {
    panelLateral.classList.add("abierto");
    panelLateral.setAttribute("aria-hidden", "false");
    btnEngranaje.setAttribute("aria-expanded", "true");
}

function cerrarPanel() {
    panelLateral.classList.remove("abierto");
    panelLateral.setAttribute("aria-hidden", "true");
    btnEngranaje.setAttribute("aria-expanded", "false");
}

/* ---------- 4. TEMA Y MODO OSCURO ---------- */

function cambiarModo() {
    var oscuro = document.body.classList.toggle("oscuro");
    document.getElementById("btn-modo").textContent = oscuro ? "🔆 Modo claro" : "🌑 Modo oscuro";
}

function cambiarColor() {
    var esMorado = document.body.classList.contains("tema-morado");
    document.body.classList.toggle("tema-morado", !esMorado);
    document.body.classList.toggle("tema-naranja", esMorado);
    document.getElementById("btn-color").textContent = esMorado ? "🍇 Tema morado" : "🍊 Tema naranja";
}
/* ---------- 5. MÚSICA Y SONIDOS ---------- */

var musica = document.getElementById("musica-fondo");
var botonMusica = document.getElementById("btn-musica");
musica.volume = 0.2;

function pintarBotonMusica() {
    botonMusica.textContent = musica.paused ? "🎵 Reproducir música" : "🔇 Pausar música";
}

function reproducirMusica() {
    musica.play().catch(function () {
        pintarBotonMusica();
    });
}

function toggleMusica() {
    if (musica.paused) {
        reproducirMusica();
    } else {
        musica.pause();
    }
}

musica.addEventListener("play", pintarBotonMusica);
musica.addEventListener("pause", pintarBotonMusica);

function arrancarMusicaAlPrimerClic(evento) {
    if (evento.target.closest("#btn-musica")) { return; }
    if (musica.paused) { reproducirMusica(); }
    document.removeEventListener("pointerdown", arrancarMusicaAlPrimerClic);
}
document.addEventListener("pointerdown", arrancarMusicaAlPrimerClic);

function reproducirSonido() {
    var golpe = document.getElementById("audio-golpe");
    if (!golpe) { return; }
    golpe.currentTime = 0;
    golpe.volume = 0.35;
    golpe.play().catch(function () {});
}

/* ---------- 6. BUZÓN DE QUEJAS ---------- */

function enviarQueja(evento) {
    evento.preventDefault();

    var asunto = document.getElementById("asunto-queja").value.trim();
    var mensaje = document.getElementById("mensaje-queja").value.trim();
    var destino = "david.puerta@correounivalle.edu.co";
    var enlace = "mailto:" + destino +
        "?subject=" + encodeURIComponent("Portafolio I.V.U. - " + asunto) +
        "&body=" + encodeURIComponent(mensaje + "\n\nEnviado desde el portafolio I.V.U.");

    window.location.href = enlace;

    document.getElementById("asunto-queja").value = "";
    document.getElementById("mensaje-queja").value = "";
    cerrarPanel();
}

/* ---------- 7. BOTÓN FLOTANTE ---------- */

function actualizarBotonFlotante() {
    var enBitacora = vistaActual === "clases" || vistaActual === "actividades";
    var conScroll = window.scrollY > 280;
    document.getElementById("btn-flotante").classList.toggle("visible", enBitacora && conScroll);
}

window.addEventListener("scroll", actualizarBotonFlotante, { passive: true });

/* ---------- 8. TECLADO Y ACCESIBILIDAD ---------- */

document.querySelectorAll(".tarjeta-clase").forEach(function (tarjeta) {
    tarjeta.addEventListener("keydown", function (evento) {
        if (evento.key === "Enter" || evento.key === " ") {
            evento.preventDefault();
            abrirModal(tarjeta);
        }
    });
});

document.addEventListener("keydown", function (evento) {
    if (evento.key !== "Escape") { return; }
    if (modal.classList.contains("abierto")) {
        cerrarModal();
    } else if (panelLateral.classList.contains("abierto")) {
        cerrarPanel();
    }
});

/* ---------- 9. ESTADO INICIAL ---------- */

pintarBotonMusica();
actualizarBotonFlotante();