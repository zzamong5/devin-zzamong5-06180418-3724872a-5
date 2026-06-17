import { Router } from "express";
import { getTasks, getTaskById, createTask, deleteTask } from "../services/taskService";

const router = Router();

router.get("/", getTasks);
router.get("/:id", getTaskById);
router.post("/", createTask);
router.delete("/:id", deleteTask);

export default router;
