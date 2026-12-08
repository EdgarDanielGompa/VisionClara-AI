const MAXIMO = 5 * 1024 * 1024;
const $ = (id) => document.getElementById(id);

let seleccionada = null;
let url = null;
let turno = 0; // descarta validaciones que ya quedaron obsoletas

export const obtenerImagen = () => seleccionada;

// Revisa los primeros bytes: la extensión por sí sola no es confiable.
async function tipoReal(archivo) {
  const b = new Uint8Array(await archivo.slice(0, 12).arrayBuffer());
  const texto = String.fromCharCode(...b);
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'image/jpeg';
  if (texto.startsWith('\x89PNG\r\n\x1a\n')) return 'image/png';
  if (texto.startsWith('RIFF') && texto.slice(8) === 'WEBP') return 'image/webp';
  return null;
}

async function validar(archivo) {
  if (archivo.size > MAXIMO) return 'La imagen supera los 5 MB. Elige una más ligera.';
  if (!(await tipoReal(archivo))) return 'Formato no compatible. Usa JPG, PNG o WEBP.';
  try {
    (await createImageBitmap(archivo)).close();
  } catch {
    return 'La imagen está dañada y no se puede abrir. Elige otra.';
  }
  return '';
}

function limpiar() {
  turno++;
  seleccionada = null;
  if (url) URL.revokeObjectURL(url);
  url = null;
  $('archivo').value = '';
  $('imagen').removeAttribute('src');
  $('vista').hidden = true;
  $('error').textContent = '';
  $('aviso').textContent = '';
}

async function cargar(archivo) {
  if (!archivo) return;
  limpiar();
  const actual = turno;
  const error = await validar(archivo);
  if (actual !== turno) return;
  if (error) {
    $('error').textContent = error;
    return;
  }
  seleccionada = archivo;
  url = URL.createObjectURL(archivo);
  $('imagen').src = url;
  $('imagen').alt = `Vista previa de ${archivo.name}`;
  $('datos').textContent = `${archivo.name} (${Math.ceil(archivo.size / 1024)} KB)`;
  $('vista').hidden = false;
  $('aviso').textContent = 'Imagen cargada correctamente.';
}

export function iniciarCarga() {
  const zona = $('zona');
  $('archivo').addEventListener('change', (e) => cargar(e.target.files[0]));
  $('quitar').addEventListener('click', () => {
    limpiar();
    $('aviso').textContent = 'Imagen eliminada.';
    $('archivo').focus();
  });

  // Evita que el navegador abra un archivo soltado fuera de la zona.
  for (const evento of ['dragover', 'drop']) {
    window.addEventListener(evento, (e) => e.preventDefault());
  }
  zona.addEventListener('dragover', () => zona.classList.add('activa'));
  zona.addEventListener('dragleave', () => zona.classList.remove('activa'));
  zona.addEventListener('drop', (e) => {
    zona.classList.remove('activa');
    cargar(e.dataTransfer.files[0]);
  });

  document.addEventListener('paste', (e) => cargar(e.clipboardData?.files[0]));

  $('analizar').addEventListener('click', () => {
    $('error').textContent = seleccionada ? '' : 'Selecciona una imagen para comenzar.';
    $('aviso').textContent = seleccionada
      ? 'La imagen está lista. El análisis con IA se conectará en la siguiente fase.'
      : '';
  });
}
