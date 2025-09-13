// =======================
// Variables globales
// =======================
let numeroSecreto;
let intento;
const maxIntentos = 10;

const entrada = document.getElementById('entrada');
const botonIntentar = document.getElementById('intentar');
const botonReiniciar = document.getElementById('reiniciar');
const feedback = document.getElementById('feedback');
const historial = document.getElementById('historial');
const intentosRestantes = document.getElementById('intentosRestantes');
const btnModoOscuro = document.getElementById('modoOscuro');

// =======================
// Inicializar juego
// =======================
function iniciarJuego() {
  numeroSecreto = Math.floor(Math.random() * 100) + 1;
  intento = 1;
  historial.innerHTML = '';
  intentosRestantes.textContent = maxIntentos;
  feedback.textContent = 'Ingresa un numero entre 1 y 100';
  feedback.className = 'mensaje neutral';
  entrada.value = '';
  entrada.disabled = false;
  botonIntentar.disabled = false;
  botonReiniciar.style.display = 'none';
}

function actualizarUI() {
  intentosRestantes.textContent = maxIntentos - intento + 1;
}

function setFeedback(mensaje, tipo) {
  feedback.textContent = mensaje;
  feedback.className = 'mensaje ' + tipo;
}

// =======================
// Manejar intento
// =======================
function manejarIntento() {
  const numero = parseInt(entrada.value);

  if (isNaN(numero) || numero < 1 || numero > 100) {
    setFeedback('Por favor ingresa un numero valido entre 1 y 100.', 'error');
    return;
  }

  // Mostrar intento en historial
  const chip = document.createElement('span');
  chip.classList.add('chip');
  chip.textContent = numero;
  historial.appendChild(chip);

  // Si acierta
  if (numero === numeroSecreto) {
    setFeedback('¡Felicidades! Adivinaste el numero en el intento ' + intento + '.', 'success');

    // Animación pop
    feedback.classList.remove('pop');
    void feedback.offsetWidth; // reflow
    feedback.classList.add('pop');

    terminarJuego(true);
    return;
  }

  // Si aún quedan intentos
  if (intento < maxIntentos) {
    if (numero < numeroSecreto) {
      setFeedback('Fallaste. El numero magico es mayor que ' + numero + '.', 'error');
    } else {
      setFeedback('Fallaste. El numero magico es menor que ' + numero + '.', 'error');
    }

    // Animación shake
    feedback.classList.remove('shake');
    void feedback.offsetWidth; // reflow
    feedback.classList.add('shake');

    intento++;
    entrada.value = '';
    entrada.focus();
    actualizarUI();
    return;
  }

  // Si no quedan intentos
  setFeedback('¡Juego terminado! El numero era ' + numeroSecreto + '.', 'error');
  terminarJuego(false);
}

function terminarJuego(gano) {
  entrada.disabled = true;
  botonIntentar.disabled = true;
  botonReiniciar.style.display = 'inline-block';
}

// =======================
// Eventos
// =======================
botonIntentar.addEventListener('click', manejarIntento);
botonReiniciar.addEventListener('click', iniciarJuego);

// Permitir Enter para intentar
entrada.addEventListener('keyup', (e) => {
  if (e.key === 'Enter' && !botonIntentar.disabled) {
    manejarIntento();
  }
});

// Botón modo oscuro
if (btnModoOscuro) {
  btnModoOscuro.addEventListener('click', () => {
    document.body.classList.toggle('dark');
  });
}

// Iniciar al cargar
iniciarJuego();
