import express from "express";

import{
    getHabits, createHabit, updateHabit, deleteHabit, archiveHabit, reorderHabit
} from "../controllers/HabitController.js";

import {protect} from "../middleware/authMiddleware.js";


const router = express.Router();

router.use(protect);

router.get("/", getHabits);
router.post("/", createHabit);
router.put("/reorder", reorderHabit);
// :id - for particular id as parameter
router.put("/:id", updateHabit);
router.delete("/:id", deleteHabit);
router.put("/:id/archive", archiveHabit);

export default router;