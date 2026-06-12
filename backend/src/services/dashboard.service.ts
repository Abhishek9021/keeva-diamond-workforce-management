import { employeeRepository } from '../repositories/employee.repository';
import { diamondRepository } from '../repositories/diamond.repository';
import { workEntryRepository } from '../repositories/workEntry.repository';
import { DashboardStats } from '../interfaces/common.interface';
import Diamond from '../models/diamond.model';
import WorkEntry from '../models/workEntry.model';

export class DashboardService {
  async getStats(): Promise<DashboardStats> {
    const [totalEmployees, totalDiamonds, totalWorkEntries, totalSalaryPaid] = await Promise.all([
      employeeRepository.count(),
      diamondRepository.count(),
      workEntryRepository.count(),
      workEntryRepository.getTotalSalaryPaid(),
    ]);

    return {
      totalEmployees,
      totalDiamonds,
      totalWorkEntries,
      totalSalaryPaid,
    };
  }

  async getWorkTypeDistribution() {
    return workEntryRepository.getWorkTypeDistribution();
  }

  async getMonthlySalaryDistribution() {
    return workEntryRepository.getMonthlySalaryDistribution();
  }

  async getDiamondStatusDistribution() {
    const distribution = await Diamond.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    return distribution;
  }

  async getRecentActivity(limit: number = 10) {
    return WorkEntry.find()
      .sort({ date: -1, createdAt: -1 })
      .limit(limit)
      .populate('employeeId', 'name')
      .populate('diamondId', 'diamondCode');
  }

  async getTopEmployees(limit: number = 5) {
    return WorkEntry.aggregate([
      {
        $group: {
          _id: '$employeeId',
          totalEntries: { $sum: 1 },
          quantityProcessed: { $sum: '$quantity' },
          totalSalary: { $sum: '$salaryAmount' }
        }
      },
      { $sort: { totalSalary: -1 } },
      { $limit: limit },
      {
        $lookup: {
          from: 'employees',
          localField: '_id',
          foreignField: '_id',
          as: 'employee'
        }
      },
      { $unwind: '$employee' },
      {
        $project: {
          _id: 1,
          employeeName: '$employee.name',
          totalEntries: 1,
          quantityProcessed: 1,
          totalSalary: 1
        }
      }
    ]);
  }
}

export const dashboardService = new DashboardService();
