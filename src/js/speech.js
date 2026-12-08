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

const ERRORES = {
  'not-allowed': 'El navegador bloqueó el micrófono para el reconocimiento de voz.',
  'service-not-allowed': 'Este navegador no permite usar su servicio de reconocimiento de voz.',
  'network': 'No se pudo conectar con el servicio de voz del navegador. Prueba en Google Chrome.',
  'no-speech': 'No se detectó voz. Habla justo después de pulsar el botón.',
  'audio-capture': 'No se encontró un micrófono. Revisa el dispositivo de entrada.',
  'language-not-supported': 'El navegador no admite el reconocimiento en español.',
};

// Solo una escucha a la vez; el mismo botón la detiene.
function escuchar(boton, alReconocer) {
  if (escucha) return escucha.stop();
  detenerLectura();
  const r = new Reconocimiento();
  let oido = '';
  let fallo = '';
  r.lang = 'es-MX';
  r.interimResults = true;
  r.onaudiostart = () => avisar('Micrófono activo. Habla ahora.');
  r.onresult = (e) => {
    oido = Array.from(e.results, (x) => x[0].transcript).join(' ').trim();
    avisar(`Escuchando: ${oido}`);
  };
  r.onerror = (e) => { fallo = e.error; };
  // Se actúa al terminar: algunos navegadores nunca marcan el resultado como final.
  r.onend = () => {
    escucha = null;
    boton.setAttribute('aria-pressed', 'false');
    if (oido) alReconocer(oido);
    else avisar(`${ERRORES[fallo] || 'No se recibió ningún texto.'} (código: ${fallo || 'sin resultado'})`);
  };
  try {
    r.start();
    escucha = r;
    boton.setAttribute('aria-pressed', 'true');
    avisar('Iniciando el micrófono…');
  } catch (e) {
    avisar(`No se pudo iniciar el reconocimiento de voz (${e.name}).`);
  }
}

function ejecutar(frase) {
  const dicho = frase.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const ordenes = [
    [/\bquitar?\b/, 'quitar imagen', () => $('quitar').click()],
    [/\b(detener|deten|parar)\b/, 'detener', detenerLectura],
    [/\b(leer|lee)\b/, 'leer descripción', () => $('resultados').hidden ? avisar('Todavía no hay resultados.') : leer($('descripcion').value)],
    [/\banaliza(r)?\b/, 'analizar', () => $('analizar').click()],
    [/\bcontraste\b/, 'contraste', () => $('contraste').click()],
  ];
  const orden = ordenes.find(([patron]) => patron.test(dicho));
  if (!orden) return avisar(`Escuché "${frase}", pero no es un comando.`);
  avisar(`Comando: ${orden[1]}.`);
  orden[2]();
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
