import { Request, Response } from "express";
import { Task, ApiResponse, PaginatedResponse } from "../models/types";

// Simulated database
const tasks: Task[] = [];

export async function getTasks(req: Request, res: Response): Promise<void> {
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
    const paginatedItems = tasks.slice(startIndex, endIndex);
    const totalPages = Math.ceil(tasks.length / pageSize);

    // --- Duplicated: date formatting ---
    const formattedItems = paginatedItems.map((task) => ({
      ...task,
      dueDate: task.dueDate ? new Date(task.dueDate).toISOString().split("T")[0] : null,
      createdAt: new Date(task.createdAt).toISOString().split("T")[0],
      updatedAt: new Date(task.updatedAt).toISOString().split("T")[0],
    }));

    const response: PaginatedResponse<typeof formattedItems[number]> = {
      items: formattedItems,
      total: tasks.length,
      page,
      pageSize,
      totalPages,
    };

    res.status(200).json({ success: true, data: response } as ApiResponse<typeof response>);
  } catch (error) {
    // --- Duplicated: error handling ---
    const message = error instanceof Error ? error.message : "Unknown error occurred";
    console.error(`[TaskService] Error in getTasks: ${message}`);
    res.status(500).json({
      success: false,
      error: "Internal server error",
      message: process.env.NODE_ENV === "development" ? message : undefined,
    } as ApiResponse<never>);
  }
}

export async function getTaskById(req: Request, res: Response): Promise<void> {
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

    const task = tasks.find((t) => t.id === id);
    if (!task) {
      res.status(404).json({
        success: false,
        error: `Task with ID '${id}' not found.`,
      } as ApiResponse<never>);
      return;
    }

    // --- Duplicated: date formatting ---
    const formattedTask = {
      ...task,
      dueDate: task.dueDate ? new Date(task.dueDate).toISOString().split("T")[0] : null,
      createdAt: new Date(task.createdAt).toISOString().split("T")[0],
      updatedAt: new Date(task.updatedAt).toISOString().split("T")[0],
    };

    res.status(200).json({ success: true, data: formattedTask } as ApiResponse<typeof formattedTask>);
  } catch (error) {
    // --- Duplicated: error handling ---
    const message = error instanceof Error ? error.message : "Unknown error occurred";
    console.error(`[TaskService] Error in getTaskById: ${message}`);
    res.status(500).json({
      success: false,
      error: "Internal server error",
      message: process.env.NODE_ENV === "development" ? message : undefined,
    } as ApiResponse<never>);
  }
}

export async function createTask(req: Request, res: Response): Promise<void> {
  try {
    const { title, description, projectId, assigneeId, status, priority, dueDate } = req.body;

    // --- Duplicated: input validation ---
    const errors: string[] = [];
    if (!title || typeof title !== "string" || title.trim().length === 0) {
      errors.push("Title is required and must be a non-empty string.");
    }
    if (!description || typeof description !== "string" || description.trim().length === 0) {
      errors.push("Description is required and must be a non-empty string.");
    }
    if (!projectId || typeof projectId !== "string" || projectId.trim().length === 0) {
      errors.push("Project ID is required and must be a non-empty string.");
    }
    if (!assigneeId || typeof assigneeId !== "string" || assigneeId.trim().length === 0) {
      errors.push("Assignee ID is required and must be a non-empty string.");
    }
    if (status && !["todo", "in_progress", "done"].includes(status)) {
      errors.push("Status must be one of: todo, in_progress, done.");
    }
    if (priority && !["low", "medium", "high", "critical"].includes(priority)) {
      errors.push("Priority must be one of: low, medium, high, critical.");
    }
    if (dueDate && isNaN(Date.parse(dueDate))) {
      errors.push("Due date must be a valid date string.");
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
    const id = `tsk_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

    const newTask: Task = {
      id,
      title: title.trim(),
      description: description.trim(),
      projectId,
      assigneeId,
      status: status || "todo",
      priority: priority || "medium",
      dueDate: dueDate ? new Date(dueDate) : null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    tasks.push(newTask);

    // --- Duplicated: date formatting ---
    const formattedTask = {
      ...newTask,
      dueDate: newTask.dueDate ? new Date(newTask.dueDate).toISOString().split("T")[0] : null,
      createdAt: new Date(newTask.createdAt).toISOString().split("T")[0],
      updatedAt: new Date(newTask.updatedAt).toISOString().split("T")[0],
    };

    res.status(201).json({ success: true, data: formattedTask } as ApiResponse<typeof formattedTask>);
  } catch (error) {
    // --- Duplicated: error handling ---
    const message = error instanceof Error ? error.message : "Unknown error occurred";
    console.error(`[TaskService] Error in createTask: ${message}`);
    res.status(500).json({
      success: false,
      error: "Internal server error",
      message: process.env.NODE_ENV === "development" ? message : undefined,
    } as ApiResponse<never>);
  }
}

export async function deleteTask(req: Request, res: Response): Promise<void> {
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

    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1) {
      res.status(404).json({
        success: false,
        error: `Task with ID '${id}' not found.`,
      } as ApiResponse<never>);
      return;
    }

    tasks.splice(index, 1);

    res.status(200).json({
      success: true,
      message: `Task '${id}' deleted successfully.`,
    } as ApiResponse<never>);
  } catch (error) {
    // --- Duplicated: error handling ---
    const message = error instanceof Error ? error.message : "Unknown error occurred";
    console.error(`[TaskService] Error in deleteTask: ${message}`);
    res.status(500).json({
      success: false,
      error: "Internal server error",
      message: process.env.NODE_ENV === "development" ? message : undefined,
    } as ApiResponse<never>);
  }
}
