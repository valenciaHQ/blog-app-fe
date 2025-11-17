/** @format */

export interface ApiError {
  message: string;
  code?: string;
  statusCode?: number;
}

export class BackendError extends Error {
  code?: string;
  statusCode?: number;

  constructor(message: string, statusCode?: number, code?: string) {
    super(message);
    this.name = "BackendError";
    this.statusCode = statusCode;
    this.code = code;
  }
}
