import { FilterQuery } from 'mongoose';
import { BaseRepository, PaginatedResult } from './base.repository';
import Employee from '../models/employee.model';
import { IEmployee, EmployeeQuery } from '../interfaces/employee.interface';

export class EmployeeRepository extends BaseRepository<IEmployee> {
  constructor() {
    super(Employee);
  }

  async findByEmployeeId(employeeId: string): Promise<IEmployee | null> {
    return this.model.findOne({ employeeId });
  }

  async searchAndPaginate(query: EmployeeQuery): Promise<PaginatedResult<IEmployee>> {
    const { search, page = 1, limit = 10 } = query;
    const filter: FilterQuery<IEmployee> = {};

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { employeeId: { $regex: search, $options: 'i' } },
        { department: { $regex: search, $options: 'i' } },
      ];
    }

    return this.findPaginated(filter, page, limit);
  }
}

export const employeeRepository = new EmployeeRepository();
