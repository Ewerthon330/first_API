import express from 'express';
import productController from '../controller/productController';
import { authenticate, authorize } from '../middleware/authMiddleware';

export const routerProduct = express.Router()

routerProduct.get('/', productController.getAllProduct)
routerProduct.get('/:id', productController.getByIdProduct)
routerProduct.post('/novo', authenticate,authorize(['Admin']), productController.createNewProduct)
routerProduct.patch('/:id', productController.editPartialProduct)
routerProduct.delete('/:id', productController.removeProduct)