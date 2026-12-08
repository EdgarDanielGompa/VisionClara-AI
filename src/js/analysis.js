import { pedirAnalisis } from './api.js';
import { detenerLectura } from './speech.js';
import { obtenerImagen } from './uploader.js';

const $ = (id) => document.getElementById(id);
let control = null;

const escapar = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const actualizarHtml = () => { $('html').value = `<img src="RUTA_DE_LA_IMAGEN" alt="${escapar($('alt').value)}">`; };

function reiniciar() {
  control?.abort();
  control = null;
  $('resultados').hidden = true;
  $('analizar').removeAttribute('aria-disabled');
}

function pintar(r) {
  detenerLectura();
  $('alt').value = r.alt_corto;
  $('descripcion').value = r.descripcion_detallada;
  $('ocr').value = r.texto_ocr;
  $('advertencias').textContent = r.advertencias.length ? `Advertencias: ${r.advertencias.join(' ')}` : '';
  actualizarHtml();
  $('resultados').hidden = false;
  $('titulo-resultados').focus();
}

export function mostrarResultado(r) {
  reiniciar();
  $('error').textContent = '';
  $('aviso').textContent = 'Resultado del historial.';
  pintar(r);
}

async function analizar() {
  if (control) return;
  const imagen = obtenerImagen();
  $('error').textContent = imagen ? '' : 'Selecciona una imagen para comenzar.';
  if (!imagen) return;

  reiniciar();
  const actual = (control = new AbortController());
  const datos = new FormData();
  datos.append('proposito', $('proposito').value);
  datos.append('detalle', document.querySelector('[name="detalle"]:checked').value);
  datos.append('contexto', $('contexto').value);
  datos.append('imagen', imagen);

  $('analizar').setAttribute('aria-disabled', 'true');
  $('aviso').textContent = 'Analizando la imagen…';
  try {
    const r = await pedirAnalisis(datos, actual.signal);
    if (actual.signal.aborted) return;
    pintar(r);
    document.dispatchEvent(new CustomEvent('analisis-completado', { detail: { nombre: imagen.name, resultado: r } }));
    $('aviso').textContent = 'Análisis completado.';
  } catch (e) {
    if (actual.signal.aborted) return;
    $('aviso').textContent = '';
    $('error').textContent = e.message;
  } finally {
    if (control === actual) {
      control = null;
      $('analizar').removeAttribute('aria-disabled');
    }
  }
}

export function iniciarAnalisis() {
  $('analizar').addEventListener('click', analizar);
  $('alt').addEventListener('input', actualizarHtml);
  document.addEventListener('imagen-cambiada', reiniciar);
  for (const boton of document.querySelectorAll('[data-copiar]')) {
    boton.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText($(boton.dataset.copiar).value);
        $('copiado').textContent = '';
        setTimeout(() => { $('copiado').textContent = 'Copiado al portapapeles.'; }, 100);
      } catch {
        $('copiado').textContent = 'No se pudo copiar. Selecciona el texto y usa Ctrl+C.';
      }
    });
  }
}
