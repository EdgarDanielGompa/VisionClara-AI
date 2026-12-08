import { mostrarResultado } from './analysis.js';

const $ = (id) => document.getElementById(id);
let entradas = [];

// Solo texto y solo durante la sesión de la pestaña; nunca imágenes.
function guardar() {
  try { sessionStorage.setItem('historial', JSON.stringify(entradas)); } catch { /* se conserva en memoria */ }
}

function boton(texto, nombre, accion) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = texto;
  b.setAttribute('aria-label', `${texto} ${nombre}`);
  b.addEventListener('click', accion);
  return b;
}

function pintar() {
  $('lista').replaceChildren(...entradas.map((entrada, i) => {
    const nombre = `${entrada.nombre}, ${entrada.hora}`;
    const li = document.createElement('li');
    const p = document.createElement('p');
    p.textContent = nombre;
    li.append(p,
      boton('Ver', nombre, () => mostrarResultado(entrada.resultado)),
      boton('Eliminar', nombre, () => {
        entradas.splice(i, 1);
        guardar();
        pintar();
        $('historial-estado').textContent = 'Análisis eliminado del historial.';
        $('titulo-historial').focus();
      }));
    return li;
  }));
  $('vacio').hidden = entradas.length > 0;
}

export function iniciarHistorial() {
  try { entradas = JSON.parse(sessionStorage.getItem('historial')) || []; } catch { entradas = []; }
  document.addEventListener('analisis-completado', (e) => {
    entradas.unshift({ ...e.detail, hora: new Date().toLocaleTimeString('es-MX') });
    entradas = entradas.slice(0, 10);
    guardar();
    pintar();
  });
  pintar();
}
