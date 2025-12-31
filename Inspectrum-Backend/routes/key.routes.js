import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { activateApiKey, deleteApiKey, generateApiKey, listApiKeys, revokeApiKey, updateApiKey } from "../controllers/key.controllers.js";

const router = express.Router();

// Generate new key
router.post("/generate", authMiddleware, generateApiKey);

// List all keys for user
router.get("/list", authMiddleware, listApiKeys);

// Revoke a key
router.post("/revoke/:id", authMiddleware, revokeApiKey);

// Activate a key
router.post("/activate/:id", authMiddleware, activateApiKey);

// Delete a key
router.delete("/delete/:id", authMiddleware, deleteApiKey);

// Edit a key
router.put("/update/:id", authMiddleware, updateApiKey);

export default router;