import { Request, Response, NextFunction } from 'express';
import { dashboardService } from '../services/dashboard.service';
import { sendSuccess } from '../utils/response';

export class DashboardController {
  async getStats(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const stats = await dashboardService.getStats();
      sendSuccess(res, stats);
    } catch (error) {
      next(error);
    }
  }

  async getChartData(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const [workTypeDistribution, monthlySalary, diamondStatusDistribution, topEmployees, recentActivity] = await Promise.all([
        dashboardService.getWorkTypeDistribution(),
        dashboardService.getMonthlySalaryDistribution(),
        dashboardService.getDiamondStatusDistribution(),
        dashboardService.getTopEmployees(5),
        dashboardService.getRecentActivity(10),
      ]);

      sendSuccess(res, {
        workTypeDistribution,
        monthlySalary,
        diamondStatusDistribution,
        topEmployees,
        recentActivity,
      });
    } catch (error) {
      next(error);
    }
  }

  async getAggregatedStats(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const [
        stats,
        workTypeDistribution,
        monthlySalary,
        diamondStatusDistribution,
        topEmployees,
        recentActivity
      ] = await Promise.all([
        dashboardService.getStats(),
        dashboardService.getWorkTypeDistribution(),
        dashboardService.getMonthlySalaryDistribution(),
        dashboardService.getDiamondStatusDistribution(),
        dashboardService.getTopEmployees(5),
        dashboardService.getRecentActivity(10),
      ]);

      sendSuccess(res, {
        ...stats,
        charts: {
          workTypeDistribution,
          monthlySalary,
          diamondStatusDistribution,
          topEmployees,
          recentActivity,
        }
      });
    } catch (error) {
      next(error);
    }
  }
}

export const dashboardController = new DashboardController();
