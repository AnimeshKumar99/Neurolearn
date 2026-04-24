import { Router } from 'express';
import { getDashboardData } from '../controllers/user.controller';
import { authenticateToken } from '../middlewares/auth.middleware';

const router = Router();

router.get('/dashboard', authenticateToken, getDashboardData);

export default router;
