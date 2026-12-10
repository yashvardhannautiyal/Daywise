import express from "express";
import {
    register, login, me, updateProfile
} from "../controllers/authController.js";

import { protect } from "../middleware/authMiddleware.js";


const router = express.Router();


// public route 
router.post("/register", register);
router.post("/login", login);

//protected route - must have a valid JWT
router.get("/me", protect, me);
router.put("/profile", protect, updateProfile);

export default router;

