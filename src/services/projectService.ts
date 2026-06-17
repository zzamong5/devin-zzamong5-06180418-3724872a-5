import { Request, Response } from "express";
import { Project } from "../models/types";
import {
  parsePaginationParams,
  paginateArray,
  handleServiceError,
  validateIdParam,
  validateRequiredString,
  validateEnum,
  sendValidationErrors,
  formatTimestamps,
  generateId,
  sendSuccess,
  sendNotFound,
  sendDeleted,
} from "../utils";

const projects: Project[] = [];

export async function getProjects(req: Request, res: Response): Promise<void> {
  try {
    const pagination = parsePaginationParams(req, res);
    if (!pagination) return;

    const { page, pageSize } = pagination;
    const result = paginateArray(projects, page, pageSize);
    const formattedItems = result.items.map(formatTimestamps);

    sendSuccess(res, { ...result, items: formattedItems });
  } catch (error) {
    handleServiceError(res, error, "ProjectService", "getProjects");
  }
}

export async function getProjectById(req: Request, res: Response): Promise<void> {
  try {
    const id = validateIdParam(req, res);
    if (!id) return;

    const project = projects.find((p) => p.id === id);
    if (!project) {
      sendNotFound(res, "Project", id);
      return;
    }

    sendSuccess(res, formatTimestamps(project));
  } catch (error) {
    handleServiceError(res, error, "ProjectService", "getProjectById");
  }
}

export async function createProject(req: Request, res: Response): Promise<void> {
  try {
    const { name, description, ownerId, status } = req.body;

    const errors: string[] = [];
    validateRequiredString(name, "Name", errors);
    validateRequiredString(description, "Description", errors);
    validateRequiredString(ownerId, "Owner ID", errors);
    validateEnum(status, "Status", ["active", "archived", "draft"], errors);
    if (sendValidationErrors(res, errors)) return;

    const newProject: Project = {
      id: generateId("prj"),
      name: name.trim(),
      description: description.trim(),
      ownerId,
      status: status || "draft",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    projects.push(newProject);
    sendSuccess(res, formatTimestamps(newProject), 201);
  } catch (error) {
    handleServiceError(res, error, "ProjectService", "createProject");
  }
}

export async function deleteProject(req: Request, res: Response): Promise<void> {
  try {
    const id = validateIdParam(req, res);
    if (!id) return;

    const index = projects.findIndex((p) => p.id === id);
    if (index === -1) {
      sendNotFound(res, "Project", id);
      return;
    }

    projects.splice(index, 1);
    sendDeleted(res, "Project", id);
  } catch (error) {
    handleServiceError(res, error, "ProjectService", "deleteProject");
  }
}
