import { Request, Response } from "express";
import { Task } from "../models/types";
import {
  parsePaginationParams,
  paginateArray,
  handleServiceError,
  validateIdParam,
  validateRequiredString,
  validateEnum,
  validateDate,
  sendValidationErrors,
  formatTimestamps,
  formatOptionalDate,
  generateId,
  sendSuccess,
  sendNotFound,
  sendDeleted,
} from "../utils";

const tasks: Task[] = [];

function formatTask(task: Task) {
  return {
    ...formatTimestamps(task),
    dueDate: formatOptionalDate(task.dueDate),
  };
}

export async function getTasks(req: Request, res: Response): Promise<void> {
  try {
    const pagination = parsePaginationParams(req, res);
    if (!pagination) return;

    const { page, pageSize } = pagination;
    const result = paginateArray(tasks, page, pageSize);
    const formattedItems = result.items.map(formatTask);

    sendSuccess(res, { ...result, items: formattedItems });
  } catch (error) {
    handleServiceError(res, error, "TaskService", "getTasks");
  }
}

export async function getTaskById(req: Request, res: Response): Promise<void> {
  try {
    const id = validateIdParam(req, res);
    if (!id) return;

    const task = tasks.find((t) => t.id === id);
    if (!task) {
      sendNotFound(res, "Task", id);
      return;
    }

    sendSuccess(res, formatTask(task));
  } catch (error) {
    handleServiceError(res, error, "TaskService", "getTaskById");
  }
}

export async function createTask(req: Request, res: Response): Promise<void> {
  try {
    const { title, description, projectId, assigneeId, status, priority, dueDate } = req.body;

    const errors: string[] = [];
    validateRequiredString(title, "Title", errors);
    validateRequiredString(description, "Description", errors);
    validateRequiredString(projectId, "Project ID", errors);
    validateRequiredString(assigneeId, "Assignee ID", errors);
    validateEnum(status, "Status", ["todo", "in_progress", "done"], errors);
    validateEnum(priority, "Priority", ["low", "medium", "high", "critical"], errors);
    validateDate(dueDate, "Due date", errors);
    if (sendValidationErrors(res, errors)) return;

    const newTask: Task = {
      id: generateId("tsk"),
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
    sendSuccess(res, formatTask(newTask), 201);
  } catch (error) {
    handleServiceError(res, error, "TaskService", "createTask");
  }
}

export async function deleteTask(req: Request, res: Response): Promise<void> {
  try {
    const id = validateIdParam(req, res);
    if (!id) return;

    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1) {
      sendNotFound(res, "Task", id);
      return;
    }

    tasks.splice(index, 1);
    sendDeleted(res, "Task", id);
  } catch (error) {
    handleServiceError(res, error, "TaskService", "deleteTask");
  }
}
