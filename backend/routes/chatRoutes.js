// backend/routes/chatRoutes.js
import express from "express";
import protect from "../middleware/authMiddleware.js";
import { sendMessage, getChat } from "../controllers/chatController.js";

const router = express.Router();

router.post("/", protect, sendMessage);
router.get("/", protect, getChat);

export default router;