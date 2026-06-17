import { Request, Response } from "express";
import { User } from "../models/types";
import {
  parsePaginationParams,
  paginateArray,
  handleServiceError,
  validateIdParam,
  validateRequiredString,
  validateEnum,
  validateEmail,
  sendValidationErrors,
  formatTimestamps,
  generateId,
  sendSuccess,
  sendNotFound,
  sendDeleted,
} from "../utils";

const users: User[] = [];

export async function getUsers(req: Request, res: Response): Promise<void> {
  try {
    const pagination = parsePaginationParams(req, res);
    if (!pagination) return;

    const { page, pageSize } = pagination;
    const result = paginateArray(users, page, pageSize);
    const formattedItems = result.items.map(formatTimestamps);

    sendSuccess(res, { ...result, items: formattedItems });
  } catch (error) {
    handleServiceError(res, error, "UserService", "getUsers");
  }
}

export async function getUserById(req: Request, res: Response): Promise<void> {
  try {
    const id = validateIdParam(req, res);
    if (!id) return;

    const user = users.find((u) => u.id === id);
    if (!user) {
      sendNotFound(res, "User", id);
      return;
    }

    sendSuccess(res, formatTimestamps(user));
  } catch (error) {
    handleServiceError(res, error, "UserService", "getUserById");
  }
}

export async function createUser(req: Request, res: Response): Promise<void> {
  try {
    const { name, email, role } = req.body;

    const errors: string[] = [];
    validateRequiredString(name, "Name", errors);
    validateEmail(email, errors);
    validateEnum(role, "Role", ["admin", "member", "viewer"], errors);
    if (sendValidationErrors(res, errors)) return;

    const newUser: User = {
      id: generateId("usr"),
      name: name.trim(),
      email: email.toLowerCase().trim(),
      role: role || "member",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    users.push(newUser);
    sendSuccess(res, formatTimestamps(newUser), 201);
  } catch (error) {
    handleServiceError(res, error, "UserService", "createUser");
  }
}

export async function deleteUser(req: Request, res: Response): Promise<void> {
  try {
    const id = validateIdParam(req, res);
    if (!id) return;

    const index = users.findIndex((u) => u.id === id);
    if (index === -1) {
      sendNotFound(res, "User", id);
      return;
    }

    users.splice(index, 1);
    sendDeleted(res, "User", id);
  } catch (error) {
    handleServiceError(res, error, "UserService", "deleteUser");
  }
}
