import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => res.json({ estado: 'ok', servicio: 'VisionClara AI', gemini: Boolean(process.env.GEMINI_API_KEY) }));

export default router;
