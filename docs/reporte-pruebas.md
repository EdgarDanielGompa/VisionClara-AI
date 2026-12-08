# VisiónClara AI: reporte de pruebas (fase 5)

## Automáticas (Chromium sin interfaz, IA y reconocimiento de voz SIMULADOS)
| Prueba | Resultado |
|---|---|
| axe-core, pantalla inicial | Sin violaciones |
| axe-core, alto contraste con resultados | Sin violaciones |
| Analizar sin imagen | Correcto |
| Archivo con formato falso | Rechazado |
| Archivo mayor a 5 MB | Rechazado |
| Lógica de dictado y comandos (analizar, contraste) | Correcto con voz simulada |
| Escape de comillas en el HTML generado | Correcto |
| Registro en historial | Correcto |
| Mensaje ante error de voz | Muestra el código |
| 320 px con texto al 150 % | Sin desplazamiento horizontal |
| Errores de JavaScript | Ninguno |

## Manuales
| Prueba | Resultado |
|---|---|
| Análisis con Gemini | Funciona |
| Escuchar, pausar y reanudar | Funciona |
| Alto contraste | Funciona |
| Dictado y comandos con micrófono real | Falló en la fase 4; pendiente de repetir |
| Navegación solo con teclado | Pendiente |
| Lector de pantalla (NVDA o VoiceOver) | Pendiente |
| Lighthouse | Pendiente |
| Teléfono real | Pendiente |

## Calidad de la IA
| Imagen | ¿Descripción correcta? | ¿Texto fiel? | ¿Inventó algo? |
|---|---|---|---|
| Fotografía | | | |
| Cartel | | | |
| Infografía | | | |
| Documento | | | |
| Imagen borrosa | | | |
| Captura de pantalla | | | |
| Imagen decorativa | | | |

Las herramientas automáticas solo detectan parte de los problemas de accesibilidad.
