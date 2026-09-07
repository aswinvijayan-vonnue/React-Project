import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/error.js";
import { ZodError } from "zod";

export function notFoundHandler(
  request: Request,
  response: Response,
  next: NextFunction,
) {
  response.status(404).json({
    message: "Route not found",
  });
}

export function errorHandler(
  error: unknown,
  request: Request,
  response: Response,
  next: NextFunction,
) {
  if (error instanceof ZodError) {
    response.status(400).json({
      success: false,
      message: "Request validation failed",
    });
    return;
  }
  if (error instanceof AppError) {
    response.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
    return;
  }
  if (error instanceof Error) {
    response.status(500).json({
      success: false,
      message: error.message,
    });
  }
}
