import { Router } from "express";
import { getProjects, getProjectById, createProject, deleteProject } from "../services/projectService";

const router = Router();

router.get("/", getProjects);
router.get("/:id", getProjectById);
router.post("/", createProject);
router.delete("/:id", deleteProject);

export default router;
