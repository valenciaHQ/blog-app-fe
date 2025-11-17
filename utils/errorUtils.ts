/** @format */

import { BackendError } from "@/types/error";

export function getErrorMessage(error: BackendError | Error | string): string {
  if (typeof error === "string") return error;
  if (error instanceof BackendError) return error.message;
  return error.message || "An unexpected error occurred";
}

export function getErrorStatusCode(
  error: BackendError | Error | string
): number | undefined {
  return error instanceof BackendError ? error.statusCode : undefined;
}

export function normalizeError(error: unknown): BackendError {
  if (error instanceof BackendError) return error;

  if (error instanceof Error) {
    return new BackendError(error.message || "An unexpected error occurred");
  }

  return new BackendError("An unexpected error occurred");
}
