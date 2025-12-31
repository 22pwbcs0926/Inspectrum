import express from 'express';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { createDimension, createDimensionEntryInSupabase, deleteUserDimensionById, fetchUserDimensionById, fetchUserDimensions, loggenInUserChatHistory, loggenInUserChatHistoryForSpecificDimension, updateDimension } from '../controllers/dimension.controllers.js';
import { chatWithInspectrum } from '../controllers/chat.controllers.js';

const router = express.Router();

router.post('/chat', authMiddleware, chatWithInspectrum);
router.post('/createDimensionEntryInSupabase', authMiddleware, createDimensionEntryInSupabase)
router.get('/fetchUserDimensions', authMiddleware, fetchUserDimensions)
router.get('/fetchUserDimensionById/:dimensionId', authMiddleware, fetchUserDimensionById)
router.get('/fetchUserChatHistory', authMiddleware, loggenInUserChatHistory)
router.get('/loggenInUserChatHistoryForSpecificDimension/:dimensionId', authMiddleware, loggenInUserChatHistoryForSpecificDimension)
router.delete('/delete/:dimensionId', authMiddleware, deleteUserDimensionById)
router.post("/create", authMiddleware, createDimension);
router.put("/:id", authMiddleware, updateDimension);

export default router;