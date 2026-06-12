import { Request, Response, NextFunction } from 'express';
import { diamondService } from '../services/diamond.service';
import { sendSuccess, sendPaginated } from '../utils/response';

export class DiamondController {
  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const diamond = await diamondService.createDiamond(req.body);
      sendSuccess(res, diamond, 201);
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { search, status, page = '1', limit = '10' } = req.query;
      const result = await diamondService.getDiamonds({
        search: search as string,
        status: status as any,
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
      const diamond = await diamondService.getDiamondById(req.params.id);
      sendSuccess(res, diamond);
    } catch (error) {
      next(error);
    }
  }

  async getAllList(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const diamonds = await diamondService.getAllDiamonds();
      sendSuccess(res, diamonds);
    } catch (error) {
      next(error);
    }
  }
}

export const diamondController = new DiamondController();
