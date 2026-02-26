import { Router } from 'express';
import { askStrategicBrain } from '../controllers/chatController';

const router = Router();

router.post('/ask', askStrategicBrain);

export default router;
