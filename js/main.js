const menu = document.querySelector('#menu');
const menuBoton = document.querySelector('#menu-boton');

menuBoton.addEventListener('click', () => {
  menuBoton.setAttribute('aria-expanded', menu.classList.toggle('abierto'));
});
menu.addEventListener('click', () => {
  menu.classList.remove('abierto');
  menuBoton.setAttribute('aria-expanded', false);
});

// Sin servidor de correo: se abre el programa de correo del visitante
document.querySelector('#formulario').addEventListener('submit', (e) => {
  e.preventDefault();
  const datos = new FormData(e.target);
  const asunto = encodeURIComponent(`Contacto de ${datos.get('nombre')}`);
  const cuerpo = encodeURIComponent(`${datos.get('mensaje')}\n\nResponder a: ${datos.get('correo')}`);
  location.href = `mailto:vbucurumalambo@gmail.com?subject=${asunto}&body=${cuerpo}`;
  document.querySelector('#estado').textContent = 'Se abrirá tu correo para terminar el envío.';
});


// Anuncios de saludo: uno al entrar y otro cada vez que se toca el personaje
const anuncio = document.querySelector('#anuncio');
const saludos = [
  '¡Hola! Te doy la bienvenida.',
  'Soy Valentina, desarrolladora junior Java.',
  'Te invito a conocer mis proyectos.',
  '¡Gracias por visitarme! Escríbeme cuando quieras.',
];
let turno = 0;
let espera;

function mostrarAnuncio() {
  anuncio.hidden = false;
  anuncio.querySelector('p').textContent = saludos[turno % saludos.length];
  turno += 1;
  clearTimeout(espera);
  espera = setTimeout(() => { anuncio.hidden = true; }, 5000);
}

document.querySelector('#saludar').addEventListener('click', mostrarAnuncio);
anuncio.querySelector('button').addEventListener('click', () => { anuncio.hidden = true; });
mostrarAnuncio();

// Marca en el menú la sección visible
const observador = new IntersectionObserver((entradas) => {
  entradas.filter((e) => e.isIntersecting).forEach((e) => {
    menu.querySelectorAll('a').forEach((a) => a.classList.toggle('activo', a.hash === `#${e.target.id}`));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section').forEach((s) => observador.observe(s));
