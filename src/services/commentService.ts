import { Request, Response } from "express";
import { Comment, ApiResponse, PaginatedResponse } from "../models/types";

// Simulated database
const comments: Comment[] = [];

export async function getComments(req: Request, res: Response): Promise<void> {
  try {
    // --- Duplicated: pagination parameter parsing ---
    const page = parseInt(req.query.page as string) || 1;
    const pageSize = parseInt(req.query.pageSize as string) || 10;
    if (page < 1 || pageSize < 1 || pageSize > 100) {
      res.status(400).json({
        success: false,
        error: "Invalid pagination parameters. Page must be >= 1, pageSize must be between 1 and 100.",
      } as ApiResponse<never>);
      return;
    }
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedItems = comments.slice(startIndex, endIndex);
    const totalPages = Math.ceil(comments.length / pageSize);

    // --- Duplicated: date formatting ---
    const formattedItems = paginatedItems.map((comment) => ({
      ...comment,
      createdAt: new Date(comment.createdAt).toISOString().split("T")[0],
      updatedAt: new Date(comment.updatedAt).toISOString().split("T")[0],
    }));

    const response: PaginatedResponse<typeof formattedItems[number]> = {
      items: formattedItems,
      total: comments.length,
      page,
      pageSize,
      totalPages,
    };

    res.status(200).json({ success: true, data: response } as ApiResponse<typeof response>);
  } catch (error) {
    // --- Duplicated: error handling ---
    const message = error instanceof Error ? error.message : "Unknown error occurred";
    console.error(`[CommentService] Error in getComments: ${message}`);
    res.status(500).json({
      success: false,
      error: "Internal server error",
      message: process.env.NODE_ENV === "development" ? message : undefined,
    } as ApiResponse<never>);
  }
}

export async function getCommentById(req: Request, res: Response): Promise<void> {
  try {
    // --- Duplicated: ID validation ---
    const { id } = req.params;
    if (!id || typeof id !== "string" || id.trim().length === 0) {
      res.status(400).json({
        success: false,
        error: "Invalid ID parameter. ID must be a non-empty string.",
      } as ApiResponse<never>);
      return;
    }

    const comment = comments.find((c) => c.id === id);
    if (!comment) {
      res.status(404).json({
        success: false,
        error: `Comment with ID '${id}' not found.`,
      } as ApiResponse<never>);
      return;
    }

    // --- Duplicated: date formatting ---
    const formattedComment = {
      ...comment,
      createdAt: new Date(comment.createdAt).toISOString().split("T")[0],
      updatedAt: new Date(comment.updatedAt).toISOString().split("T")[0],
    };

    res.status(200).json({ success: true, data: formattedComment } as ApiResponse<typeof formattedComment>);
  } catch (error) {
    // --- Duplicated: error handling ---
    const message = error instanceof Error ? error.message : "Unknown error occurred";
    console.error(`[CommentService] Error in getCommentById: ${message}`);
    res.status(500).json({
      success: false,
      error: "Internal server error",
      message: process.env.NODE_ENV === "development" ? message : undefined,
    } as ApiResponse<never>);
  }
}

export async function createComment(req: Request, res: Response): Promise<void> {
  try {
    const { taskId, authorId, content } = req.body;

    // --- Duplicated: input validation ---
    const errors: string[] = [];
    if (!taskId || typeof taskId !== "string" || taskId.trim().length === 0) {
      errors.push("Task ID is required and must be a non-empty string.");
    }
    if (!authorId || typeof authorId !== "string" || authorId.trim().length === 0) {
      errors.push("Author ID is required and must be a non-empty string.");
    }
    if (!content || typeof content !== "string" || content.trim().length === 0) {
      errors.push("Content is required and must be a non-empty string.");
    }
    if (errors.length > 0) {
      res.status(400).json({
        success: false,
        error: "Validation failed",
        message: errors.join(" "),
      } as ApiResponse<never>);
      return;
    }

    // --- Duplicated: ID generation ---
    const id = `cmt_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

    const newComment: Comment = {
      id,
      taskId,
      authorId,
      content: content.trim(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    comments.push(newComment);

    // --- Duplicated: date formatting ---
    const formattedComment = {
      ...newComment,
      createdAt: new Date(newComment.createdAt).toISOString().split("T")[0],
      updatedAt: new Date(newComment.updatedAt).toISOString().split("T")[0],
    };

    res.status(201).json({ success: true, data: formattedComment } as ApiResponse<typeof formattedComment>);
  } catch (error) {
    // --- Duplicated: error handling ---
    const message = error instanceof Error ? error.message : "Unknown error occurred";
    console.error(`[CommentService] Error in createComment: ${message}`);
    res.status(500).json({
      success: false,
      error: "Internal server error",
      message: process.env.NODE_ENV === "development" ? message : undefined,
    } as ApiResponse<never>);
  }
}

export async function deleteComment(req: Request, res: Response): Promise<void> {
  try {
    // --- Duplicated: ID validation ---
    const { id } = req.params;
    if (!id || typeof id !== "string" || id.trim().length === 0) {
      res.status(400).json({
        success: false,
        error: "Invalid ID parameter. ID must be a non-empty string.",
      } as ApiResponse<never>);
      return;
    }

    const index = comments.findIndex((c) => c.id === id);
    if (index === -1) {
      res.status(404).json({
        success: false,
        error: `Comment with ID '${id}' not found.`,
      } as ApiResponse<never>);
      return;
    }

    comments.splice(index, 1);

    res.status(200).json({
      success: true,
      message: `Comment '${id}' deleted successfully.`,
    } as ApiResponse<never>);
  } catch (error) {
    // --- Duplicated: error handling ---
    const message = error instanceof Error ? error.message : "Unknown error occurred";
    console.error(`[CommentService] Error in deleteComment: ${message}`);
    res.status(500).json({
      success: false,
      error: "Internal server error",
      message: process.env.NODE_ENV === "development" ? message : undefined,
    } as ApiResponse<never>);
  }
}
