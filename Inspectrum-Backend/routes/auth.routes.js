import express from 'express';
import multer from 'multer';
import { login, signup, forgotPassword, getUser, handleLogout, resetPassword } from '../controllers/auth.controllers.js';

const router = express.Router();
const upload = multer();

router.post('/login', login);
router.post('/signup', upload.single('avatar'), signup);
router.post('/forgot-password', forgotPassword);
router.get('/user', getUser);
router.post("/logout", handleLogout);
router.post("/reset-password", resetPassword);

export default router;
