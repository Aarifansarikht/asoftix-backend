import { Router } from 'express';
import { getAllCareers, submitCareer } from '../controllers/career.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = Router();

router.route('/submitCareer').post(submitCareer);
router.route('/getAllCareers').get(authMiddleware, getAllCareers);

export default router;