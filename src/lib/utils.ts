import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export class ApiError extends Error {
  constructor(
    public statusCode: number,
    message: string
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export function createSuccessResponse<T>(data: T, message?: string) {
  return {
    success: true,
    data,
    message: message || "Request successful",
  };
}

export function createErrorResponse(error: unknown) {
  if (error instanceof ApiError) {
    return {
      success: false,
      error: error.message,
      statusCode: error.statusCode,
    };
  }

  const message = error instanceof Error ? error.message : "An unknown error occurred";
  return {
    success: false,
    error: message,
    statusCode: 500,
  };
}
