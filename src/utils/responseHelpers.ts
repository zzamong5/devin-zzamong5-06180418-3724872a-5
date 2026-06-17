import { Response } from "express";
import { ApiResponse } from "../models/types";

export function sendSuccess<T>(res: Response, data: T, statusCode = 200): void {
  res.status(statusCode).json({ success: true, data } as ApiResponse<T>);
}

export function sendNotFound(res: Response, entityName: string, id: string): void {
  res.status(404).json({
    success: false,
    error: `${entityName} with ID '${id}' not found.`,
  } as ApiResponse<never>);
}

export function sendDeleted(res: Response, entityName: string, id: string): void {
  res.status(200).json({
    success: true,
    message: `${entityName} '${id}' deleted successfully.`,
  } as ApiResponse<never>);
}
