import express from 'express'
import { addProduct, getProducts } from '../modules/products/products.controller.js';
import { authMw } from '../middlewares/auth.middleware.js';

const router = express.Router()

router.get('/', getProducts);
router.post('/add', authMw, addProduct);

export default router