import express from 'express'
import { login, register } from '../modules/auth/auth.controller.js'

const router = express.Router()

router.post('/login', login);
router.post('/register', register);

export default router