import express from 'express'
import usuarioController from '../controller/usuarioController'
//import { validate } from '../middlewares/validateRequest'
//import { createUserSchema } from '../schemas/userSchema'
//import { authenticate, authorize } from '../middlewares/authMiddleware'


export const routerUser =  express.Router()


routerUser.get('/', usuarioController.getUsertAll)
routerUser.get('/:id', usuarioController.getByUserId)
routerUser.post('/', usuarioController.createNewUser)
routerUser.patch('/:id', usuarioController.editUserPartial)
routerUser.delete('/:id', usuarioController.removeUser)

