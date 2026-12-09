const EMAIL = "tucorreo@gmail.com"; // cambiar por tu correo

const $ = (selector) => document.querySelector(selector);
const reducirMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* menú */
const botonMenu = $(".barra__boton");
const menu = $("#menu");
const enlaces = menu.querySelectorAll("a");

botonMenu.addEventListener("click", () => {
  botonMenu.setAttribute("aria-expanded", menu.classList.toggle("abierto"));
});

enlaces.forEach((enlace) => {
  enlace.addEventListener("click", () => {
    menu.classList.remove("abierto");
    botonMenu.setAttribute("aria-expanded", "false");
  });
});

const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (!entrada.isIntersecting) return;
    enlaces.forEach((enlace) => {
      enlace.classList.toggle("activo", enlace.getAttribute("href") === "#" + entrada.target.id);
    });
  });
}, { rootMargin: "-40% 0px -55% 0px" });

document.querySelectorAll("main section").forEach((seccion) => observador.observe(seccion));

/* barra de avance y botón para subir */
const progreso = $("#progreso");
const subir = $("#subir");

window.addEventListener("scroll", () => {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  progreso.style.width = (window.scrollY / total) * 100 + "%";
  subir.classList.toggle("visible", window.scrollY > 600);
});

/* mi saludo: sigue el cursor, se puede arrastrar y saluda */
const portada = $("#inicio");
const saludo = $("#saludo");
const globo = $("#globo");
const frases = ["¡Hola!", "¡Bienvenido!", "¡Mucho gusto!"];
let turno = 0;
let arrastrando = false;
let origen = { x: 0, y: 0 };
let posicion = { x: 0, y: 0 };

function mover(x, y, giro) {
  posicion = { x, y };
  saludo.style.setProperty("--mx", x + "px");
  saludo.style.setProperty("--my", y + "px");
  saludo.style.setProperty("--giro", giro + "deg");
}

function lanzarChispas() {
  const cantidad = 10;
  for (let i = 0; i < cantidad; i++) {
    const angulo = (Math.PI * 2 * i) / cantidad;
    const chispa = document.createElement("span");
    chispa.className = "chispa chispa--extra";
    chispa.style.left = "50%";
    chispa.style.top = "45%";
    chispa.style.setProperty("--dx", Math.cos(angulo) * 130 + "px");
    chispa.style.setProperty("--dy", Math.sin(angulo) * 130 + "px");
    saludo.appendChild(chispa);
    setTimeout(() => chispa.remove(), 1000);
  }
}

function saludar() {
  saludo.classList.remove("saludo--hola");
  void saludo.offsetWidth; // reinicia la animación
  saludo.classList.add("saludo--hola");
  turno = (turno + 1) % frases.length;
  globo.textContent = frases[turno];
  lanzarChispas();
}

portada.addEventListener("pointermove", (e) => {
  if (arrastrando || reducirMovimiento) return;
  const caja = saludo.getBoundingClientRect();
  const centroX = caja.left + caja.width / 2 - posicion.x;
  const centroY = caja.top + caja.height / 2 - posicion.y;
  const dx = (e.clientX - centroX) / window.innerWidth;
  const dy = (e.clientY - centroY) / window.innerHeight;
  mover(dx * 26, dy * 14, dx * 6);
});

portada.addEventListener("pointerleave", () => {
  if (!arrastrando) mover(0, 0, 0);
});

saludo.addEventListener("pointerdown", (e) => {
  arrastrando = true;
  origen = { x: e.clientX, y: e.clientY };
  saludo.setPointerCapture(e.pointerId);
  saludo.classList.add("saludo--agarrada");
});

saludo.addEventListener("pointermove", (e) => {
  if (!arrastrando) return;
  const dx = e.clientX - origen.x;
  const dy = e.clientY - origen.y;
  mover(dx, dy, Math.max(-8, Math.min(8, dx / 15)));
});

function soltar() {
  if (!arrastrando) return;
  arrastrando = false;
  saludo.classList.remove("saludo--agarrada");
  mover(0, 0, 0);
}

saludo.addEventListener("pointerup", () => {
  soltar();
  saludar();
});
saludo.addEventListener("pointercancel", soltar);

saludo.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    saludar();
  }
});

/* estrellas de la sección de contacto */
const contacto = $("#contacto");

for (let i = 0; i < 40; i++) {
  const estrella = document.createElement("span");
  estrella.className = "estrella";
  estrella.style.left = Math.random() * 100 + "%";
  estrella.style.top = Math.random() * 100 + "%";
  estrella.style.animationDelay = Math.random() * 3 + "s";
  contacto.appendChild(estrella);
}

/* formulario: abre el correo con el mensaje */
$("#formulario").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target;
  const asunto = encodeURIComponent("Contacto desde tu portafolio: " + f.nombre.value);
  const cuerpo = encodeURIComponent(f.mensaje.value + "\n\n" + f.nombre.value + " (" + f.correo.value + ")");
  window.location.href = "mailto:" + EMAIL + "?subject=" + asunto + "&body=" + cuerpo;
});
