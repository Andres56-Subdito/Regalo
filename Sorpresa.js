// Carta
const regalo = document.querySelector(".regalo");
const regalos = document.querySelector(".regalos");
const modalCarta = document.getElementById("modalCarta");

// Mensajes personalizables que saltarán del regalo
const mensajesFlotantes = [
  "Feliz cumpleaños",
  "Para la persona más especial",
  "Te amo"
];

let regaloAbierto = false;

function abrirRegalo() {
  if (regaloAbierto) return;
  regaloAbierto = true;

  const caja = document.querySelector(".caja-wrapper");
  const rect = caja.getBoundingClientRect();

  mensajesFlotantes.forEach((texto, index) => {
    const msj = document.createElement("div");
    msj.classList.add("mensaje-flotante");
    msj.innerText = texto;
    
    // Cada mensaje salta a una dirección diferente
    const desvioX = (index - 1) * 120; 
    msj.style.setProperty('--desplazamiento-x', `${desvioX}px`);
    
    // Retraso para que salgan uno tras otro
    msj.style.animationDelay = `${index * 0.4}s`;

    document.body.appendChild(msj);

    // Posición inicial en el centro del regalo
    msj.style.left = `${rect.left + rect.width / 2}px`;
    msj.style.top = `${rect.top + 30}px`;
    
    // Eliminar el elemento del DOM al finalizar
    setTimeout(() => {
        msj.remove();
    }, 3000 + (index * 400)); 
  });

  // Abrir la carta definitivamente después de la animación
  setTimeout(() => {
    modalCarta.classList.add("activo");
    
    // Mostrar los corazones
    const corazones = document.querySelectorAll('.heart-wrapper');
    corazones.forEach(c => c.classList.add('mostrar'));

    regaloAbierto = false; // Permitir que se vuelva a abrir luego
  }, 2500); 
}

regalo.addEventListener("click", abrirRegalo);
regalos.addEventListener("click", abrirRegalo);

modalCarta.addEventListener("click", () => {
  modalCarta.classList.remove("activo");
  
  // Ocultar los corazones al cerrar la carta
  const corazones = document.querySelectorAll('.heart-wrapper');
  corazones.forEach(c => c.classList.remove('mostrar'));
});

// Todo Oscuro + Soplido + Canción
const overlay = document.querySelector(".overlay");
const soplido = document.getElementById("soplido");
const cancion = document.getElementById("cancion");
const llama = document.querySelector(".llama");

llama.addEventListener("click", () => {
  soplido.currentTime = 0;
  soplido.play();

  llama.style.animation = "apagar 0.5s forwards"; // forwards -> Ultimo frame (to)

  setTimeout(() => {
    cancion.currentTime = 0;
    cancion.play();
    overlay.classList.add("hidden");
  }, 1000);
});












