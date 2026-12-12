import express from "express";
import { createUser, getUsers } from "../controllers/userController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect, authorizeRoles("admin"));

router.post("/", createUser);
router.get("/", getUsers);

export default router;