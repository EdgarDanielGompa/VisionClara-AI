import { iniciarAnalisis } from './analysis.js';
import { iniciarCarga } from './uploader.js';

const boton = document.querySelector('#contraste');
const estado = document.querySelector('#estado');

boton.addEventListener('click', () => {
  const activo = document.documentElement.classList.toggle('alto-contraste');
  boton.setAttribute('aria-pressed', String(activo));
});

async function comprobarServidor() {
  try {
    const respuesta = await fetch('/api/health');
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    estado.textContent = 'Servidor conectado.';
  } catch {
    estado.textContent = 'No se pudo conectar con el servidor. Revisa la terminal y recarga la página.';
  }
}

iniciarCarga();
iniciarAnalisis();
comprobarServidor();
