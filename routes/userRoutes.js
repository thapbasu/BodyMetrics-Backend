import express from 'express';
import { registerUser, loginUser, getMe } from '../controllers/userController.js';
import jwtVerify from '../middleware/authMiddleware.js';

const router = express.Router();

// Public
router.post('/register', registerUser);
router.post('/login', loginUser);

// Protected
router.get('/me', jwtVerify, getMe);

export default router;
