const $ = (id) => document.getElementById(id);
const voz = window.speechSynthesis;
const Reconocimiento = window.SpeechRecognition || window.webkitSpeechRecognition;
let escucha = null;
let lectura = 0;

const avisar = (texto) => { $('voz-estado').textContent = texto; };

export function detenerLectura() {
  lectura++;
  voz?.cancel();
  $('pausar').textContent = 'Pausar lectura';
}

function leer(texto) {
  detenerLectura();
  if (!texto.trim()) return avisar('No hay texto para leer.');
  const actual = lectura;
  // Fragmentos cortos: algunos navegadores cortan las lecturas largas.
  const partes = texto.match(/[\s\S]{1,200}(?=\s|$)|[\s\S]{1,200}/g);
  for (const parte of partes) {
    const frase = new SpeechSynthesisUtterance(parte);
    frase.lang = 'es-MX';
    frase.onerror = () => { if (actual === lectura) avisar('No fue posible leer el texto en voz alta.'); };
    voz.speak(frase);
  }
}

// Solo una escucha a la vez; el mismo botón la detiene.
function escuchar(boton, alReconocer) {
  if (escucha) return escucha.stop();
  detenerLectura();
  const r = new Reconocimiento();
  r.lang = 'es-MX';
  r.onresult = (e) => alReconocer(e.results[0][0].transcript);
  r.onerror = (e) => avisar(e.error === 'not-allowed'
    ? 'No se concedió acceso al micrófono. Puedes escribir el texto.'
    : 'No se pudo reconocer la voz. Intenta de nuevo.');
  r.onend = () => { escucha = null; boton.setAttribute('aria-pressed', 'false'); };
  try {
    r.start();
    escucha = r;
    boton.setAttribute('aria-pressed', 'true');
    avisar('Escuchando…');
  } catch {
    avisar('No se pudo iniciar el micrófono.');
  }
}

function ejecutar(frase) {
  const orden = frase.toLowerCase().replace(/[.!¡]/g, '').trim();
  const ordenes = {
    'analizar': () => $('analizar').click(),
    'leer descripción': () => $('resultados').hidden ? avisar('Todavía no hay resultados.') : leer($('descripcion').value),
    'detener': detenerLectura,
    'contraste': () => $('contraste').click(),
    'quitar imagen': () => $('quitar').click(),
  };
  if (!Object.hasOwn(ordenes, orden)) return avisar(`No reconocí el comando "${orden}".`);
  avisar(`Comando: ${orden}.`);
  ordenes[orden]();
}

export function iniciarVoz() {
  const botonesLeer = document.querySelectorAll('[data-leer]');
  if (voz) {
    for (const b of botonesLeer) b.addEventListener('click', () => leer($(b.dataset.leer).value));
    $('pausar').addEventListener('click', () => {
      if (!voz.speaking) return;
      const reanudar = $('pausar').textContent === 'Reanudar lectura';
      if (reanudar) voz.resume(); else voz.pause();
      $('pausar').textContent = reanudar ? 'Pausar lectura' : 'Reanudar lectura';
    });
    $('detener').addEventListener('click', detenerLectura);
  } else {
    for (const b of [...botonesLeer, $('pausar'), $('detener')]) b.disabled = true;
    avisar('Tu navegador no permite la lectura en voz alta.');
  }

  if (Reconocimiento) {
    $('dictar').addEventListener('click', (e) => escuchar(e.currentTarget, (t) => {
      $('contexto').value = `${$('contexto').value} ${t}`.trim().slice(0, 500);
      avisar('Texto agregado al contexto.');
    }));
    $('comando').addEventListener('click', (e) => escuchar(e.currentTarget, ejecutar));
  } else {
    $('dictar').disabled = $('comando').disabled = true;
    avisar('Tu navegador no permite el reconocimiento de voz. Puedes usar el teclado.');
  }
  document.addEventListener('imagen-cambiada', detenerLectura);
}
