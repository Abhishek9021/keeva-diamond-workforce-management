import { Request, Response, NextFunction } from 'express';
import { workEntryService } from '../services/workEntry.service';
import { sendSuccess, sendPaginated } from '../utils/response';

export class WorkEntryController {
  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const workEntry = await workEntryService.createWorkEntry(req.body);
      sendSuccess(res, workEntry, 201);
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { employeeId, diamondId, workType, date, startDate, endDate, page = '1', limit = '10' } = req.query;
      const result = await workEntryService.getWorkEntries({
        employeeId: employeeId as string,
        diamondId: diamondId as string,
        workType: workType as any,
        date: date as string,
        startDate: startDate as string,
        endDate: endDate as string,
        page: parseInt(page as string, 10),
        limit: parseInt(limit as string, 10),
      });
      sendPaginated(res, result.data, result.pagination);
    } catch (error) {
      next(error);
    }
  }
}

export const workEntryController = new WorkEntryController();
