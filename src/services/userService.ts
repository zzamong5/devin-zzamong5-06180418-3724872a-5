import { Request, Response } from "express";
import { User, ApiResponse, PaginatedResponse } from "../models/types";

// Simulated database
const users: User[] = [];

export async function getUsers(req: Request, res: Response): Promise<void> {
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
    const paginatedItems = users.slice(startIndex, endIndex);
    const totalPages = Math.ceil(users.length / pageSize);

    // --- Duplicated: date formatting ---
    const formattedItems = paginatedItems.map((user) => ({
      ...user,
      createdAt: new Date(user.createdAt).toISOString().split("T")[0],
      updatedAt: new Date(user.updatedAt).toISOString().split("T")[0],
    }));

    const response: PaginatedResponse<typeof formattedItems[number]> = {
      items: formattedItems,
      total: users.length,
      page,
      pageSize,
      totalPages,
    };

    res.status(200).json({ success: true, data: response } as ApiResponse<typeof response>);
  } catch (error) {
    // --- Duplicated: error handling ---
    const message = error instanceof Error ? error.message : "Unknown error occurred";
    console.error(`[UserService] Error in getUsers: ${message}`);
    res.status(500).json({
      success: false,
      error: "Internal server error",
      message: process.env.NODE_ENV === "development" ? message : undefined,
    } as ApiResponse<never>);
  }
}

export async function getUserById(req: Request, res: Response): Promise<void> {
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

    const user = users.find((u) => u.id === id);
    if (!user) {
      res.status(404).json({
        success: false,
        error: `User with ID '${id}' not found.`,
      } as ApiResponse<never>);
      return;
    }

    // --- Duplicated: date formatting ---
    const formattedUser = {
      ...user,
      createdAt: new Date(user.createdAt).toISOString().split("T")[0],
      updatedAt: new Date(user.updatedAt).toISOString().split("T")[0],
    };

    res.status(200).json({ success: true, data: formattedUser } as ApiResponse<typeof formattedUser>);
  } catch (error) {
    // --- Duplicated: error handling ---
    const message = error instanceof Error ? error.message : "Unknown error occurred";
    console.error(`[UserService] Error in getUserById: ${message}`);
    res.status(500).json({
      success: false,
      error: "Internal server error",
      message: process.env.NODE_ENV === "development" ? message : undefined,
    } as ApiResponse<never>);
  }
}

export async function createUser(req: Request, res: Response): Promise<void> {
  try {
    const { name, email, role } = req.body;

    // --- Duplicated: input validation ---
    const errors: string[] = [];
    if (!name || typeof name !== "string" || name.trim().length === 0) {
      errors.push("Name is required and must be a non-empty string.");
    }
    if (!email || typeof email !== "string") {
      errors.push("Email is required and must be a string.");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push("Email must be a valid email address.");
    }
    if (role && !["admin", "member", "viewer"].includes(role)) {
      errors.push("Role must be one of: admin, member, viewer.");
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
    const id = `usr_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

    const newUser: User = {
      id,
      name: name.trim(),
      email: email.toLowerCase().trim(),
      role: role || "member",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    users.push(newUser);

    // --- Duplicated: date formatting ---
    const formattedUser = {
      ...newUser,
      createdAt: new Date(newUser.createdAt).toISOString().split("T")[0],
      updatedAt: new Date(newUser.updatedAt).toISOString().split("T")[0],
    };

    res.status(201).json({ success: true, data: formattedUser } as ApiResponse<typeof formattedUser>);
  } catch (error) {
    // --- Duplicated: error handling ---
    const message = error instanceof Error ? error.message : "Unknown error occurred";
    console.error(`[UserService] Error in createUser: ${message}`);
    res.status(500).json({
      success: false,
      error: "Internal server error",
      message: process.env.NODE_ENV === "development" ? message : undefined,
    } as ApiResponse<never>);
  }
}

export async function deleteUser(req: Request, res: Response): Promise<void> {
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

    const index = users.findIndex((u) => u.id === id);
    if (index === -1) {
      res.status(404).json({
        success: false,
        error: `User with ID '${id}' not found.`,
      } as ApiResponse<never>);
      return;
    }

    users.splice(index, 1);

    res.status(200).json({
      success: true,
      message: `User '${id}' deleted successfully.`,
    } as ApiResponse<never>);
  } catch (error) {
    // --- Duplicated: error handling ---
    const message = error instanceof Error ? error.message : "Unknown error occurred";
    console.error(`[UserService] Error in deleteUser: ${message}`);
    res.status(500).json({
      success: false,
      error: "Internal server error",
      message: process.env.NODE_ENV === "development" ? message : undefined,
    } as ApiResponse<never>);
  }
}
