import { ErrorApp } from '../utils/validators.js';

export function manejarErrores(err, req, res, next) {
  let estado = 502;
  let error = 'No fue posible analizar la imagen. Intenta de nuevo.';
  if (err instanceof ErrorApp) [estado, error] = [err.estado, err.message];
  else if (err.code === 'LIMIT_FILE_SIZE') [estado, error] = [413, 'La imagen supera el tamaño permitido.'];
  else if (err.name === 'MulterError') [estado, error] = [400, 'La solicitud no es válida.'];
  else if (err.status === 429) [estado, error] = [429, 'Se alcanzó el límite de solicitudes. Espera un momento.'];
  else if (err.status >= 500) [estado, error] = [503, 'El servicio de inteligencia artificial no está disponible.'];
  // Solo datos técnicos: nunca la imagen ni su contenido.
  console.error('Error de análisis:', err.name, err.status ?? err.code ?? estado);
  res.status(estado).json({ error });
}
