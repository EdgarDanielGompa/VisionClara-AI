export class ErrorApp extends Error {
  constructor(estado, mensaje) { super(mensaje); this.estado = estado; }
}

export const PROPOSITOS = ['Fotografía', 'Material educativo', 'Documento o cartel', 'Infografía', 'Gráfica o diagrama', 'Captura de pantalla', 'Otro'];
const DETALLES = ['breve', 'estandar', 'detallado'];

export function tipoReal(b) {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'image/jpeg';
  if (b.subarray(0, 8).toString('hex') === '89504e470d0a1a0a') return 'image/png';
  if (b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP') return 'image/webp';
  return null;
}

export function validarSolicitud(req) {
  if (!req.file) throw new ErrorApp(400, 'Selecciona una imagen para comenzar.');
  const mimeType = tipoReal(req.file.buffer);
  if (!mimeType) throw new ErrorApp(415, 'El formato del archivo no es compatible.');
  const { proposito, detalle, contexto } = req.body;
  return {
    imagen: req.file.buffer,
    mimeType,
    proposito: PROPOSITOS.includes(proposito) ? proposito : 'Otro',
    detalle: DETALLES.includes(detalle) ? detalle : 'estandar',
    contexto: String(contexto ?? '').slice(0, 500),
  };
}
