import 'dotenv/config';
import express from 'express';
import health from './routes/health.js';

import analysis from './routes/analysis.js';
import { manejarErrores } from './middleware/errorHandler.js';

const app = express();
const port = Number(process.env.PORT) || 5000;

app.disable('x-powered-by');
if (process.env.VERCEL) app.set('trust proxy', 1); // IP real para el límite de solicitudes
app.use('/api/health', health);
app.use('/api/analizar', analysis);
app.use('/api', (req, res) => res.status(404).json({ error: 'Ruta no encontrada.' }));

app.use(manejarErrores);

// En Vercel no se abre un puerto: la plataforma invoca la aplicación.
if (!process.env.VERCEL) {
  app.listen(port, '127.0.0.1', () => console.log(`API en http://127.0.0.1:${port}`));
}

export default app;
