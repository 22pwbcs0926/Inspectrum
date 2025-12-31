import express from "express";
import { getActiveJobs, getJobStatus } from "../controllers/job.controllers.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/active", authMiddleware, getActiveJobs);
router.get("/:jobId", getJobStatus);

export default router;