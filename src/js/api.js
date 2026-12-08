export async function pedirAnalisis(datos, signal) {
  const respuesta = await fetch('/api/analizar', { method: 'POST', body: datos, signal });
  const cuerpo = await respuesta.json().catch(() => ({}));
  if (!respuesta.ok) throw new Error(cuerpo.error || 'El servidor no respondió. Revisa la terminal.');
  return cuerpo;
}
