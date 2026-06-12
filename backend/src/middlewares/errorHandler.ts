import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../utils/errors';

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  const isDev = process.env.NODE_ENV !== 'production';
  const timestamp = new Date().toISOString();
  let statusCode = 500;
  let errorCode = 'INTERNAL_ERROR';
  let message = isDev ? err.message : 'Internal server error';
  let validationErrors: any = undefined;

  // Zod validation errors
  if (err instanceof ZodError) {
    statusCode = 400;
    errorCode = 'VALIDATION_ERROR';
    message = 'Validation failed';
    validationErrors = err.errors.map((e) => ({
      field: e.path.join('.'),
      message: e.message,
    }));
  }
  // Custom application errors
  else if (err instanceof AppError) {
    statusCode = err.statusCode;
    errorCode = 'APP_ERROR';
    message = err.message;
  }
  // Mongoose duplicate key error
  else if ((err as any).code === 11000) {
    statusCode = 409;
    errorCode = 'DUPLICATE_KEY_ERROR';
    const field = Object.keys((err as any).keyValue)[0];
    message = `Duplicate value for ${field}. This ${field} already exists.`;
  }
  // Mongoose validation error
  else if (err.name === 'ValidationError') {
    statusCode = 400;
    errorCode = 'DB_VALIDATION_ERROR';
    message = 'Validation failed';
    validationErrors = Object.values((err as any).errors).map((e: any) => ({
      field: e.path,
      message: e.message,
    }));
  }
  // Mongoose cast error (invalid ObjectId)
  else if (err.name === 'CastError') {
    statusCode = 400;
    errorCode = 'INVALID_ID_FORMAT';
    message = 'Invalid ID format';
  } else {
    // Log unknown errors only
    console.error('Unhandled error:', err);
  }

  res.status(statusCode).json({
    success: false,
    errorCode,
    message,
    timestamp,
    ...(validationErrors && { errors: validationErrors }),
    ...(isDev && { stack: err.stack }),
  });
};
