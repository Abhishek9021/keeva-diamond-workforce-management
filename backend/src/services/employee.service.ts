import { employeeRepository } from '../repositories/employee.repository';
import { IEmployee, EmployeeQuery, CreateEmployeeDto } from '../interfaces/employee.interface';
import { PaginatedResult } from '../repositories/base.repository';
import { AppError } from '../utils/errors';

export class EmployeeService {
  async createEmployee(data: CreateEmployeeDto): Promise<IEmployee> {
    const existing = await employeeRepository.findByEmployeeId(data.employeeId);
    if (existing) {
      throw new AppError(`Employee with ID ${data.employeeId} already exists`, 409);
    }

    return employeeRepository.create({
      employeeId: data.employeeId,
      name: data.name,
      department: data.department,
      joiningDate: new Date(data.joiningDate),
    } as any);
  }

  async getEmployees(query: EmployeeQuery): Promise<PaginatedResult<IEmployee>> {
    return employeeRepository.searchAndPaginate(query);
  }

  async getEmployeeById(id: string): Promise<IEmployee> {
    const employee = await employeeRepository.findById(id);
    if (!employee) {
      throw new AppError('Employee not found', 404);
    }
    return employee;
  }

  async getEmployeeByEmployeeId(employeeId: string): Promise<IEmployee> {
    const employee = await employeeRepository.findByEmployeeId(employeeId);
    if (!employee) {
      throw new AppError('Employee not found', 404);
    }
    return employee;
  }

  async getAllEmployees(): Promise<IEmployee[]> {
    return employeeRepository.findAll();
  }
}

export const employeeService = new EmployeeService();
