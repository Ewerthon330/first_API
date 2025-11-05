import express from 'express'
import {routerProduct} from './router/routerProduct'
import cors from 'cors'
import { route } from './controller/router'
import { routerUser } from './router/routerUser'
import { routerAuth } from './router/routerAuth'
export const app =  express()

app.use(cors())
app.use(express.json())
app.use('/api/product', routerProduct)
app.use('/api/router', route)
app.use('/api/user', routerUser)
app.use('api/login', routerAuth)