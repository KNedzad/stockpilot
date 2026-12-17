import { Request, Response, NextFunction } from "express";

export const errorHandler = (
  error: unknown,
  _request: Request,
  response: Response,
  _next: NextFunction
) => {
console.error(error);
response.status(500).json({
  message: "Internal server error",
});
};