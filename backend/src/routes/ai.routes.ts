import { Router } from 'express';
import { generateNotes, generateQuiz, chatWithAI, upload } from '../controllers/ai.controller';
import { authenticateToken } from '../middlewares/auth.middleware';

const router = Router();

router.post('/generate-notes', authenticateToken, upload.single('file'), generateNotes);
router.post('/generate-quiz', authenticateToken, generateQuiz);
router.post('/chat', authenticateToken, chatWithAI);

export default router;
