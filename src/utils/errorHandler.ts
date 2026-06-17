import { Response } from "express";
import { ApiResponse } from "../models/types";

export function handleServiceError(res: Response, error: unknown, serviceName: string, methodName: string): void {
  const message = error instanceof Error ? error.message : "Unknown error occurred";
  console.error(`[${serviceName}] Error in ${methodName}: ${message}`);
  res.status(500).json({
    success: false,
    error: "Internal server error",
    message: process.env.NODE_ENV === "development" ? message : undefined,
  } as ApiResponse<never>);
}
