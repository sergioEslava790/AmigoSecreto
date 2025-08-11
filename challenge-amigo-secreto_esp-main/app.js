// Referencias a los elementos del HTML
const inputNombre = document.getElementById('amigo');
const listaVisual = document.getElementById('listaAmigos');
const zonaSorteo = document.getElementById('resultado');

// Lista para guardar los nombres ingresados
const listaDeAmigos = [];

// Función que se ejecuta al hacer clic en "Añadir"
function agregarAmigo() {
  const nuevoNombre = inputNombre.value.trim();

  if (nuevoNombre === '') {
    alert('Por favor, ingresa un nombre válido.');
    return;
  }

  listaDeAmigos.push(nuevoNombre);
  inputNombre.value = '';
  inputNombre.focus();

  mostrarNombresEnPantalla();
  limpiarResultadoAnterior();
}

// Actualiza la lista de nombres en pantalla
function mostrarNombresEnPantalla() {
  listaVisual.innerHTML = '';

  listaDeAmigos.forEach((nombre) => {
    const elementoLista = document.createElement('li');
    elementoLista.textContent = nombre;
    listaVisual.appendChild(elementoLista);
  });
}

// Función que se ejecuta al hacer clic en "Sortear amigo"
function sortearAmigo() {
  if (listaDeAmigos.length === 0) {
    alert('No hay nombres para sortear.');
    return;
  }

  const indiceAleatorio = Math.floor(Math.random() * listaDeAmigos.length);
  const elegido = listaDeAmigos[indiceAleatorio];

  zonaSorteo.innerHTML = `<li>🎉 El amigo secreto es: <strong>${elegido}</strong></li>`;
}

// Limpia el resultado anterior antes de un nuevo sorteo
function limpiarResultadoAnterior() {
  zonaSorteo.innerHTML = '';
}