import { Router } from 'express';
import { deleteCloudinaryFile, deleteSelectedFile, uploadFile } from '../controllers/file.controller.js';
import { upload } from "../middlewares/multer.middleware.js";


const router = Router();

router.route('/uploadFile').post(upload.single("file"),uploadFile);
router.route('/deleteFileByURL').delete(deleteCloudinaryFile);
router.route('/deleteSelectedFile').delete(deleteSelectedFile);

export default router;

