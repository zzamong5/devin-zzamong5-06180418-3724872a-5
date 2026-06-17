import { Request, Response } from "express";
import { Comment } from "../models/types";
import {
  parsePaginationParams,
  paginateArray,
  handleServiceError,
  validateIdParam,
  validateRequiredString,
  sendValidationErrors,
  formatTimestamps,
  generateId,
  sendSuccess,
  sendNotFound,
  sendDeleted,
} from "../utils";

const comments: Comment[] = [];

export async function getComments(req: Request, res: Response): Promise<void> {
  try {
    const pagination = parsePaginationParams(req, res);
    if (!pagination) return;

    const { page, pageSize } = pagination;
    const result = paginateArray(comments, page, pageSize);
    const formattedItems = result.items.map(formatTimestamps);

    sendSuccess(res, { ...result, items: formattedItems });
  } catch (error) {
    handleServiceError(res, error, "CommentService", "getComments");
  }
}

export async function getCommentById(req: Request, res: Response): Promise<void> {
  try {
    const id = validateIdParam(req, res);
    if (!id) return;

    const comment = comments.find((c) => c.id === id);
    if (!comment) {
      sendNotFound(res, "Comment", id);
      return;
    }

    sendSuccess(res, formatTimestamps(comment));
  } catch (error) {
    handleServiceError(res, error, "CommentService", "getCommentById");
  }
}

export async function createComment(req: Request, res: Response): Promise<void> {
  try {
    const { taskId, authorId, content } = req.body;

    const errors: string[] = [];
    validateRequiredString(taskId, "Task ID", errors);
    validateRequiredString(authorId, "Author ID", errors);
    validateRequiredString(content, "Content", errors);
    if (sendValidationErrors(res, errors)) return;

    const newComment: Comment = {
      id: generateId("cmt"),
      taskId,
      authorId,
      content: content.trim(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    comments.push(newComment);
    sendSuccess(res, formatTimestamps(newComment), 201);
  } catch (error) {
    handleServiceError(res, error, "CommentService", "createComment");
  }
}

export async function deleteComment(req: Request, res: Response): Promise<void> {
  try {
    const id = validateIdParam(req, res);
    if (!id) return;

    const index = comments.findIndex((c) => c.id === id);
    if (index === -1) {
      sendNotFound(res, "Comment", id);
      return;
    }

    comments.splice(index, 1);
    sendDeleted(res, "Comment", id);
  } catch (error) {
    handleServiceError(res, error, "CommentService", "deleteComment");
  }
}
