import express  from 'express'
import { authController } from '../Controller/authController.js'
import { loginController } from '../Controller/loginController.js'

const authRoutes=express.Router()
authRoutes.post('/signUp',authController)
authRoutes.post('/logIn',loginController)

export  default authRoutes

//http://localhost:3000/api/auth/signUp
//http://localhost:3000/api/auth/logIn