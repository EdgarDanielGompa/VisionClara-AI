import { iniciarPreferencias } from './accessibility.js';
import { iniciarAnalisis } from './analysis.js';
import { iniciarHistorial } from './history.js';
import { iniciarVoz } from './speech.js';
import { iniciarCarga } from './uploader.js';

const estado = document.querySelector('#estado');

async function comprobarServidor() {
  try {
    const respuesta = await fetch('/api/health');
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    estado.textContent = 'Servidor conectado.';
  } catch {
    estado.textContent = 'No se pudo conectar con el servidor. Revisa la terminal y recarga la página.';
  }
}

iniciarPreferencias();
iniciarCarga();
iniciarAnalisis();
iniciarVoz();
iniciarHistorial();
comprobarServidor();
