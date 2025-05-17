import { Router } from 'express';
import { sendContactUsEmail } from '../controllers/contactUs.controller.js';

const router = Router();

router.route('/enquiry').post(sendContactUsEmail);

export default router;