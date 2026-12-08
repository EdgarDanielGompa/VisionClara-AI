# VisiónClara AI
Aplicación web que genera texto alternativo, descripción detallada, texto extraído (OCR) y código HTML a partir de una imagen. Proyecto académico.

## Tecnologías y arquitectura
Navegador (HTML, CSS, JavaScript, Vite, Web Speech API) → `POST /api/analizar` (Express, Multer) → Gemini (`@google/genai`).
La API Key solo existe en el servidor. Las imágenes se procesan en memoria y no se guardan.

## Desarrollo
    npm install
    cp -n .env.example .env   # escribe tu GEMINI_API_KEY
    npm run dev               # puerto 5173

## Despliegue en Vercel
1. Importa el repositorio (preset Vite, directorio raíz `./`).
2. En Environment Variables agrega `GEMINI_API_KEY` (y opcionalmente `GEMINI_MODEL`).
3. Despliega. Si cambias una variable, vuelve a desplegar.
4. Comprueba `/api/health`: debe indicar `"gemini": true`.

## Limitaciones
- Imágenes JPG, PNG o WEBP de hasta 4 MB.
- La IA puede equivocarse; revisa cada resultado.
- El reconocimiento de voz depende del navegador (probado por el autor en Chrome).
- El límite de solicitudes es por instancia del servidor, no global.
- No certifica el cumplimiento de WCAG.

## Conclusiones
Pendiente: redactar a partir de `docs/reporte-pruebas.md`.

# VisiónClara AI

Fase 1: estructura base (frontend con Vite y API con Express).



![Pleca  ITGAM](.github/assets/pleca_itgam.jpg)

#🌐🕷️🧠 Desarrollo de Aplicaciones Web  Inteligentes

Proyecto de la materia de Desarrollo Web Server Side Rendering

#🚀 Competencias a Desarrollar

El participante identifica los frameworks más utilizados en la industria para el desarrollo de aplicaciones web y emplea uno de ellos para desarrollar aplicaciones web siguiendo las mejores prácticas de desarrollo.


#🏙️Convesion de iconos para commits más comunes en Desarrollo Web

Esta convención sigue los lineamientos de Conventional Commits combinados con Gitmoji, lo que facilita la lectura del historial y la generación automática de changelogs.

| Icono | Tipo de Commit | Descripción |
|:-----:|:--------------:|:------------|
| ✨ | `feat` | Nueva funcionalidad para el usuario |
| 🐛 | `fix` | Corrección de un bug |
| 📝 | `docs` | Cambios en la documentación |
| 💄 | `style` | Cambios de formato/estilo (espacios, comas, punto y coma, etc.) |
| ♻️ | `refactor` | Refactorización del código (sin cambiar funcionalidad) |
| ⚡ | `perf` | Mejoras de rendimiento |
| ✅ | `test` | Añadir o modificar tests |
| 🔧 | `chore` | Tareas de mantenimiento, configuración, dependencias |
| 🚀 | `deploy` | Despliegue a producción/staging |
| 🎨 | `ui` | Cambios en la interfaz o diseño visual |
| 🔒 | `security` | Mejoras o fixes de seguridad |
| 🌐 | `i18n` | Internacionalización y traducciones |
| 📱 | `responsive` | Adaptaciones para móviles/tablets |
| 🗑️ | `remove` | Eliminación de código o archivos obsoletos |
| ⏪ | `revert` | Revertir un commit anterior |
| 🔀 | `merge` | Fusionar ramas |
| 🏗️ | `build` | Cambios en el sistema de build o herramientas |
| 👷 | `ci` | Cambios en integración continua |
| 📦 | `deps` | Actualización de dependencias |
| 🩹 | `hotfix` | Corrección urgente en producción |
| 🚧 | `wip` | Trabajo en progreso |
| 💚 | `ci-fix` | Arreglar el pipeline de CI |
| 🗃️ | `db` | Cambios en base de datos/migraciones |
| 🔍 | `seo` | Mejoras de SEO |
| ♿ | `a11y` | Mejoras de accesibilidad |