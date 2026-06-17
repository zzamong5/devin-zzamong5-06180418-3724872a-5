import { Request, Response } from "express";
import { Project, ApiResponse, PaginatedResponse } from "../models/types";

// Simulated database
const projects: Project[] = [];

export async function getProjects(req: Request, res: Response): Promise<void> {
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
    const paginatedItems = projects.slice(startIndex, endIndex);
    const totalPages = Math.ceil(projects.length / pageSize);

    // --- Duplicated: date formatting ---
    const formattedItems = paginatedItems.map((project) => ({
      ...project,
      createdAt: new Date(project.createdAt).toISOString().split("T")[0],
      updatedAt: new Date(project.updatedAt).toISOString().split("T")[0],
    }));

    const response: PaginatedResponse<typeof formattedItems[number]> = {
      items: formattedItems,
      total: projects.length,
      page,
      pageSize,
      totalPages,
    };

    res.status(200).json({ success: true, data: response } as ApiResponse<typeof response>);
  } catch (error) {
    // --- Duplicated: error handling ---
    const message = error instanceof Error ? error.message : "Unknown error occurred";
    console.error(`[ProjectService] Error in getProjects: ${message}`);
    res.status(500).json({
      success: false,
      error: "Internal server error",
      message: process.env.NODE_ENV === "development" ? message : undefined,
    } as ApiResponse<never>);
  }
}

export async function getProjectById(req: Request, res: Response): Promise<void> {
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

    const project = projects.find((p) => p.id === id);
    if (!project) {
      res.status(404).json({
        success: false,
        error: `Project with ID '${id}' not found.`,
      } as ApiResponse<never>);
      return;
    }

    // --- Duplicated: date formatting ---
    const formattedProject = {
      ...project,
      createdAt: new Date(project.createdAt).toISOString().split("T")[0],
      updatedAt: new Date(project.updatedAt).toISOString().split("T")[0],
    };

    res.status(200).json({ success: true, data: formattedProject } as ApiResponse<typeof formattedProject>);
  } catch (error) {
    // --- Duplicated: error handling ---
    const message = error instanceof Error ? error.message : "Unknown error occurred";
    console.error(`[ProjectService] Error in getProjectById: ${message}`);
    res.status(500).json({
      success: false,
      error: "Internal server error",
      message: process.env.NODE_ENV === "development" ? message : undefined,
    } as ApiResponse<never>);
  }
}

export async function createProject(req: Request, res: Response): Promise<void> {
  try {
    const { name, description, ownerId, status } = req.body;

    // --- Duplicated: input validation ---
    const errors: string[] = [];
    if (!name || typeof name !== "string" || name.trim().length === 0) {
      errors.push("Name is required and must be a non-empty string.");
    }
    if (!description || typeof description !== "string" || description.trim().length === 0) {
      errors.push("Description is required and must be a non-empty string.");
    }
    if (!ownerId || typeof ownerId !== "string" || ownerId.trim().length === 0) {
      errors.push("Owner ID is required and must be a non-empty string.");
    }
    if (status && !["active", "archived", "draft"].includes(status)) {
      errors.push("Status must be one of: active, archived, draft.");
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
    const id = `prj_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

    const newProject: Project = {
      id,
      name: name.trim(),
      description: description.trim(),
      ownerId,
      status: status || "draft",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    projects.push(newProject);

    // --- Duplicated: date formatting ---
    const formattedProject = {
      ...newProject,
      createdAt: new Date(newProject.createdAt).toISOString().split("T")[0],
      updatedAt: new Date(newProject.updatedAt).toISOString().split("T")[0],
    };

    res.status(201).json({ success: true, data: formattedProject } as ApiResponse<typeof formattedProject>);
  } catch (error) {
    // --- Duplicated: error handling ---
    const message = error instanceof Error ? error.message : "Unknown error occurred";
    console.error(`[ProjectService] Error in createProject: ${message}`);
    res.status(500).json({
      success: false,
      error: "Internal server error",
      message: process.env.NODE_ENV === "development" ? message : undefined,
    } as ApiResponse<never>);
  }
}

export async function deleteProject(req: Request, res: Response): Promise<void> {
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

    const index = projects.findIndex((p) => p.id === id);
    if (index === -1) {
      res.status(404).json({
        success: false,
        error: `Project with ID '${id}' not found.`,
      } as ApiResponse<never>);
      return;
    }

    projects.splice(index, 1);

    res.status(200).json({
      success: true,
      message: `Project '${id}' deleted successfully.`,
    } as ApiResponse<never>);
  } catch (error) {
    // --- Duplicated: error handling ---
    const message = error instanceof Error ? error.message : "Unknown error occurred";
    console.error(`[ProjectService] Error in deleteProject: ${message}`);
    res.status(500).json({
      success: false,
      error: "Internal server error",
      message: process.env.NODE_ENV === "development" ? message : undefined,
    } as ApiResponse<never>);
  }
}
