import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { subirImagen } from '../middleware/upload.js';
import { validarSolicitud } from '../utils/validators.js';
import { analizarImagen } from '../services/geminiService.js';

const router = Router();
const limite = rateLimit({ windowMs: 60000, limit: 10, message: { error: 'Demasiadas solicitudes. Espera un minuto.' } });

router.post('/', limite, subirImagen, async (req, res) => {
  res.json(await analizarImagen(validarSolicitud(req)));
});

export default router;
