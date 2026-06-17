import { Request, Response } from "express";
import { ApiResponse } from "../models/types";

export function validateIdParam(req: Request, res: Response): string | null {
  const { id } = req.params;
  if (!id || typeof id !== "string" || id.trim().length === 0) {
    res.status(400).json({
      success: false,
      error: "Invalid ID parameter. ID must be a non-empty string.",
    } as ApiResponse<never>);
    return null;
  }
  return id;
}

export function validateRequiredString(value: unknown, fieldName: string, errors: string[]): void {
  if (!value || typeof value !== "string" || (value as string).trim().length === 0) {
    errors.push(`${fieldName} is required and must be a non-empty string.`);
  }
}

export function validateEnum(value: unknown, fieldName: string, allowedValues: string[], errors: string[]): void {
  if (value && !allowedValues.includes(value as string)) {
    errors.push(`${fieldName} must be one of: ${allowedValues.join(", ")}.`);
  }
}

export function validateEmail(value: unknown, errors: string[]): void {
  if (!value || typeof value !== "string") {
    errors.push("Email is required and must be a string.");
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    errors.push("Email must be a valid email address.");
  }
}

export function validateDate(value: unknown, fieldName: string, errors: string[]): void {
  if (value && isNaN(Date.parse(value as string))) {
    errors.push(`${fieldName} must be a valid date string.`);
  }
}

export function sendValidationErrors(res: Response, errors: string[]): boolean {
  if (errors.length > 0) {
    res.status(400).json({
      success: false,
      error: "Validation failed",
      message: errors.join(" "),
    } as ApiResponse<never>);
    return true;
  }
  return false;
}
