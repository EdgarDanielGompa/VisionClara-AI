const $ = (id) => document.getElementById(id);
const TAMANOS = [100, 125, 150];

const leer = (clave) => { try { return localStorage.getItem(clave); } catch { return null; } };
const guardar = (clave, valor) => { try { localStorage.setItem(clave, valor); } catch { /* sin almacenamiento */ } };

export function iniciarPreferencias() {
  const raiz = document.documentElement;
  const contraste = (activo) => {
    raiz.classList.toggle('alto-contraste', activo);
    $('contraste').setAttribute('aria-pressed', String(activo));
    guardar('contraste', activo ? '1' : '0');
  };
  const tamano = (valor) => {
    const n = TAMANOS.includes(Number(valor)) ? Number(valor) : 100;
    raiz.style.fontSize = `${n}%`;
    $('tamano').value = String(n);
    guardar('tamano', n);
  };
  contraste(leer('contraste') === '1');
  tamano(leer('tamano'));
  $('contraste').addEventListener('click', () => contraste(!raiz.classList.contains('alto-contraste')));
  $('tamano').addEventListener('change', (e) => tamano(e.target.value));
}
