import e, { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { addProduct, deleteProduct, getAllProducts, getProductById, getProductsByCategory, updateProduct } from '../controllers/product.controller.js';

const router = Router();

router.route('/addProduct').post(authMiddleware, addProduct);
router.route('/getAllProducts').get( getAllProducts);
router.route('/getProductById/:id').get( getProductById);
router.route('/updateProduct/:id').put(authMiddleware, updateProduct);
router.route('/deleteProduct/:id').delete(authMiddleware, deleteProduct);
router.route('/getProductsByCategory/:categoryId').get( getProductsByCategory);

export default router;