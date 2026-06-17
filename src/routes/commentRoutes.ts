import { Router } from "express";
import { getComments, getCommentById, createComment, deleteComment } from "../services/commentService";

const router = Router();

router.get("/", getComments);
router.get("/:id", getCommentById);
router.post("/", createComment);
router.delete("/:id", deleteComment);

export default router;
