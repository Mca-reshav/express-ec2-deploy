import express from 'express'
import { addUsers, getUsers } from '../modules/users/users.controller.js';
import { authMw } from '../middlewares/auth.middleware.js';

const router = express.Router()

router.get('/', getUsers);
router.post('/add', authMw, addUsers);

export default router