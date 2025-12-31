// routes/api.routes.js
import express from "express";
import {
    createUserApiController,
    queryCustomApiController,
    listUserApisController,
    deleteUserApiById,
    updateUserApiById,
    // getApiStatsController,
} from "../controllers/api.controllers.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { checkApiKey } from "../middlewares/checkApiKey.middleware.js";
import { rateLimiter } from "../middlewares/rateLimiter.middleware.js";

const router = express.Router();

// ======================= USER APIs =======================

// Create a new user API
router.post("/user-apis/create", authMiddleware, createUserApiController);

// List all APIs for the current user
router.get("/custom", authMiddleware, listUserApisController);

// Get stats (calls, errors, chart) for a specific API
// router.get("/user-apis/:id/stats", authMiddleware, getApiStatsController);

// Update API by ID
router.put("/user-apis/update/:id", authMiddleware, updateUserApiById);

// Delete API by ID
router.delete("/user-apis/delete/:id", authMiddleware, deleteUserApiById);

// ======================= EXTERNAL Queries =======================

// External consumers query a dimension with API key
router.post("/custom/:url_path/query", checkApiKey, queryCustomApiController);

export default router;
