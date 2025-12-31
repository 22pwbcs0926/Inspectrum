import express from 'express';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { playground } from '../controllers/playground.controllers.js';

const router = express.Router();

// Test endpoint for the classifier - accessible via /api/playground/query-classifier
router.post('/query-classifier', authMiddleware, playground);

export default router;