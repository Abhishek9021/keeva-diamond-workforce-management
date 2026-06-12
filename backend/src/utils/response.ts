import { Response } from 'express';

export const sendSuccess = <T>(res: Response, data: T, statusCode: number = 200): void => {
  res.status(statusCode).json({
    success: true,
    data,
  });
};

export const sendPaginated = <T>(
  res: Response,
  data: T[],
  pagination: any,
  statusCode: number = 200
): void => {
  res.status(statusCode).json({
    success: true,
    data,
    pagination,
  });
};

export const sendError = (res: Response, message: string, statusCode: number = 500): void => {
  res.status(statusCode).json({
    success: false,
    message,
  });
};
