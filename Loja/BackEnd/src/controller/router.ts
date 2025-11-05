import express from 'express'
import chatController from './chatController'
export const route = express.Router()
route.post('/chat', chatController.handler)