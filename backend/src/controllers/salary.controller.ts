import { Request, Response, NextFunction } from 'express';
import { salaryService } from '../services/salary.service';
import { sendSuccess } from '../utils/response';

export class SalaryController {
  async getEmployeeSalary(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const salary = await salaryService.getEmployeeSalary(req.params.employeeId);
      sendSuccess(res, salary);
    } catch (error) {
      next(error);
    }
  }

  async getAllSalaries(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const salaries = await salaryService.getAllEmployeeSalaries();
      sendSuccess(res, salaries);
    } catch (error) {
      next(error);
    }
  }
}

export const salaryController = new SalaryController();
