// routes/api.routes.js
import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { assistantChat } from "../controllers/assistant.controllers.js";
const router = express.Router();

router.post('/chat', authMiddleware, assistantChat)

export default router;
