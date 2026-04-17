import { HttpError } from "../utils/httpError.js";

export function errorHandler(error, _req, res, _next) {
  const statusCode = error instanceof HttpError ? error.statusCode : 500;

  res.status(statusCode).json({
    error: {
      message: error.message || "Unexpected server error.",
      details: error instanceof HttpError ? error.details : undefined
    }
  });
}
