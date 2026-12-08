import { GoogleGenAI } from '@google/genai';
import { INSTRUCCIONES } from '../utils/prompts.js';
import { ErrorApp } from '../utils/validators.js';

const texto = { type: 'string' };
const lista = { type: 'array', items: texto };
const properties = {
  alt_corto: texto, descripcion_detallada: texto, texto_ocr: texto,
  tipo_contenido: texto, elementos_principales: lista, advertencias: lista,
};
const esquema = { type: 'object', properties, required: Object.keys(properties) };

export async function analizarImagen({ imagen, mimeType, proposito, detalle, contexto }) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new ErrorApp(503, 'Falta configurar GEMINI_API_KEY en el servidor.');
  const ai = new GoogleGenAI({ apiKey, httpOptions: { timeout: 60000 } });

  const respuesta = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL || 'gemini-3.8-flash',
    contents: [{ role: 'user', parts: [
      { inlineData: { mimeType, data: imagen.toString('base64') } },
      { text: JSON.stringify({ proposito, nivel_de_detalle: detalle, contexto }) },
    ] }],
    config: { systemInstruction: INSTRUCCIONES, responseMimeType: 'application/json', responseJsonSchema: esquema },
  });

  let datos;
  try { datos = JSON.parse(respuesta.text); } catch { datos = null; }
  const valido = datos && Object.entries(properties).every(([clave, { type }]) =>
    type === 'array'
      ? Array.isArray(datos[clave]) && datos[clave].every((x) => typeof x === 'string')
      : typeof datos[clave] === 'string');
  if (!valido) throw new ErrorApp(502, 'La IA devolvió una respuesta incompleta. Intenta de nuevo.');
  return datos;
}
