import { Request, Response } from "express";
import { ApiResponse, PaginatedResponse } from "../models/types";

interface PaginationParams {
  page: number;
  pageSize: number;
}

export function parsePaginationParams(req: Request, res: Response): PaginationParams | null {
  const page = parseInt(req.query.page as string) || 1;
  const pageSize = parseInt(req.query.pageSize as string) || 10;

  if (page < 1 || pageSize < 1 || pageSize > 100) {
    res.status(400).json({
      success: false,
      error: "Invalid pagination parameters. Page must be >= 1, pageSize must be between 1 and 100.",
    } as ApiResponse<never>);
    return null;
  }

  return { page, pageSize };
}

export function paginateArray<T>(items: T[], page: number, pageSize: number): PaginatedResponse<T> {
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedItems = items.slice(startIndex, endIndex);
  const totalPages = Math.ceil(items.length / pageSize);

  return {
    items: paginatedItems,
    total: items.length,
    page,
    pageSize,
    totalPages,
  };
}
