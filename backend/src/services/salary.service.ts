import mongoose from 'mongoose';
import { workEntryRepository } from '../repositories/workEntry.repository';
import { employeeRepository } from '../repositories/employee.repository';
import { SalaryResponse } from '../interfaces/common.interface';
import { AppError } from '../utils/errors';
import WorkEntry from '../models/workEntry.model';

export class SalaryService {
  async getEmployeeSalary(employeeId: string) {
    let employee;

    if (mongoose.Types.ObjectId.isValid(employeeId)) {
      employee = await employeeRepository.findById(employeeId);
    }

    if (!employee) {
      employee = await employeeRepository.findByEmployeeId(employeeId);
    }

    if (!employee) {
      throw new AppError('Employee not found', 404);
    }

    const workEntries = await workEntryRepository.findByEmployee((employee._id as any).toString());

    const totalSalary = workEntries.reduce((sum, entry) => sum + entry.salaryAmount, 0);
    const totalQuantity = workEntries.reduce((sum, entry) => sum + entry.quantity, 0);

    const breakdown = {
      Cutting: 0,
      Polishing: 0,
      Grading: 0,
    };

    workEntries.forEach(entry => {
      if (entry.workType === 'Cutting') breakdown.Cutting += entry.salaryAmount;
      if (entry.workType === 'Polishing') breakdown.Polishing += entry.salaryAmount;
      if (entry.workType === 'Grading') breakdown.Grading += entry.salaryAmount;
    });

    return {
      employeeId: employee.employeeId,
      employeeName: employee.name,
      totalSalary,
      totalEntries: workEntries.length,
      totalQuantity,
      breakdown,
    };
  }

  async getAllEmployeeSalaries() {
    const employees = await employeeRepository.findAll();
    const allWorkEntries = await WorkEntry.find().lean();

    const workEntriesByEmployee = new Map<string, any[]>();
    for (const entry of allWorkEntries) {
      const empIdStr = entry.employeeId.toString();
      if (!workEntriesByEmployee.has(empIdStr)) {
        workEntriesByEmployee.set(empIdStr, []);
      }
      workEntriesByEmployee.get(empIdStr)!.push(entry);
    }

    const salaries = [];

    for (const employee of employees) {
      const empIdStr = (employee._id as any).toString();
      const workEntries = workEntriesByEmployee.get(empIdStr) || [];

      const totalSalary = workEntries.reduce((sum, entry) => sum + entry.salaryAmount, 0);
      const totalQuantity = workEntries.reduce((sum, entry) => sum + entry.quantity, 0);

      const breakdown = {
        Cutting: 0,
        Polishing: 0,
        Grading: 0,
      };

      workEntries.forEach(entry => {
        if (entry.workType === 'Cutting') breakdown.Cutting += entry.salaryAmount;
        if (entry.workType === 'Polishing') breakdown.Polishing += entry.salaryAmount;
        if (entry.workType === 'Grading') breakdown.Grading += entry.salaryAmount;
      });

      salaries.push({
        employeeId: employee.employeeId,
        employeeName: employee.name,
        totalSalary,
        totalEntries: workEntries.length,
        totalQuantity,
        breakdown,
      });
    }

    return salaries;
  }
}

export const salaryService = new SalaryService();
