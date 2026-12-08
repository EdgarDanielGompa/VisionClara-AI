import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => res.json({ estado: 'ok', servicio: 'VisionClara AI' }));

export default router;
