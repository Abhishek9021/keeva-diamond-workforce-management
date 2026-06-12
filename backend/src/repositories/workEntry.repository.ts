import { FilterQuery } from 'mongoose';
import { BaseRepository, PaginatedResult } from './base.repository';
import WorkEntry from '../models/workEntry.model';
import { IWorkEntry, WorkEntryQuery } from '../interfaces/workEntry.interface';

export class WorkEntryRepository extends BaseRepository<IWorkEntry> {
  constructor() {
    super(WorkEntry);
  }

  async searchAndPaginate(query: WorkEntryQuery): Promise<PaginatedResult<IWorkEntry>> {
    const { employeeId, diamondId, workType, date, startDate, endDate, page = 1, limit = 10 } = query;
    const filter: FilterQuery<IWorkEntry> = {};

    if (employeeId) {
      filter.employeeId = employeeId;
    }

    if (diamondId) {
      filter.diamondId = diamondId;
    }

    if (workType) {
      filter.workType = workType;
    }

    if (date) {
      const dateObj = new Date(date);
      const startOfDay = new Date(dateObj.setHours(0, 0, 0, 0));
      const endOfDay = new Date(dateObj.setHours(23, 59, 59, 999));
      filter.date = { $gte: startOfDay, $lte: endOfDay };
    } else if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }

    const skip = (page - 1) * limit;
    const total = await this.model.countDocuments(filter);
    const data = await this.model
      .find(filter)
      .populate('employeeId', 'employeeId name department')
      .populate('diamondId', 'diamondCode caratWeight status')
      .sort({ date: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalPages = Math.ceil(total / limit);

    return {
      data,
      pagination: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    };
  }

  async findByEmployee(employeeId: string): Promise<IWorkEntry[]> {
    return this.model
      .find({ employeeId })
      .populate('diamondId', 'diamondCode caratWeight status')
      .sort({ date: -1 });
  }

  async getTotalSalaryByEmployee(employeeId: string): Promise<number> {
    const result = await this.model.aggregate([
      { $match: { employeeId: employeeId as any } },
      { $group: { _id: null, totalSalary: { $sum: '$salaryAmount' } } },
    ]);
    return result.length > 0 ? result[0].totalSalary : 0;
  }

  async getTotalSalaryPaid(): Promise<number> {
    const result = await this.model.aggregate([
      { $group: { _id: null, totalSalary: { $sum: '$salaryAmount' } } },
    ]);
    return result.length > 0 ? result[0].totalSalary : 0;
  }

  async getWorkTypeDistribution(): Promise<{ _id: string; count: number }[]> {
    return this.model.aggregate([
      { $group: { _id: '$workType', count: { $sum: 1 } } },
    ]);
  }

  async getMonthlySalaryDistribution(): Promise<{ _id: { year: number; month: number }; totalSalary: number; count: number }[]> {
    return this.model.aggregate([
      {
        $group: {
          _id: {
            year: { $year: '$date' },
            month: { $month: '$date' },
          },
          totalSalary: { $sum: '$salaryAmount' },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
      { $limit: 12 },
    ]);
  }
}

export const workEntryRepository = new WorkEntryRepository();
