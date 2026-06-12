import { Request, Response, NextFunction } from 'express';
import { employeeService } from '../services/employee.service';
import { sendSuccess, sendPaginated } from '../utils/response';

export class EmployeeController {
  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const employee = await employeeService.createEmployee(req.body);
      sendSuccess(res, employee, 201);
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { search, page = '1', limit = '10' } = req.query;
      const result = await employeeService.getEmployees({
        search: search as string,
        page: parseInt(page as string, 10),
        limit: parseInt(limit as string, 10),
      });
      sendPaginated(res, result.data, result.pagination);
    } catch (error) {
      next(error);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const employee = await employeeService.getEmployeeById(req.params.id);
      sendSuccess(res, employee);
    } catch (error) {
      next(error);
    }
  }

  async getAllList(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const employees = await employeeService.getAllEmployees();
      sendSuccess(res, employees);
    } catch (error) {
      next(error);
    }
  }
}

export const employeeController = new EmployeeController();
