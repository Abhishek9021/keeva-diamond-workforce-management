import { workEntryRepository } from '../repositories/workEntry.repository';
import { employeeRepository } from '../repositories/employee.repository';
import { diamondRepository } from '../repositories/diamond.repository';
import { IWorkEntry, WorkEntryQuery, CreateWorkEntryDto, WorkType } from '../interfaces/workEntry.interface';
import { DiamondStatus } from '../interfaces/diamond.interface';
import { PaginatedResult } from '../repositories/base.repository';
import { AppError } from '../utils/errors';

export class WorkEntryService {
  async createWorkEntry(data: CreateWorkEntryDto): Promise<IWorkEntry> {
    const employee = await employeeRepository.findById(data.employeeId);
    if (!employee) {
      throw new AppError('Employee not found. Please provide a valid employee ID.', 404);
    }

    const diamond = await diamondRepository.findById(data.diamondId);
    if (!diamond) {
      throw new AppError('Diamond not found. Please provide a valid diamond ID.', 404);
    }

    const entryDate = new Date(data.date);
    if (entryDate < employee.joiningDate) {
      throw new AppError('Work entry date cannot be before employee joining date.', 400);
    }

    const rateInPaise = Math.round(data.ratePerPiece * 100);
    const totalInPaise = data.quantity * rateInPaise;
    const salaryAmount = totalInPaise / 100;

    const workEntry = await workEntryRepository.create({
      employeeId: data.employeeId,
      diamondId: data.diamondId,
      workType: data.workType,
      quantity: data.quantity,
      ratePerPiece: data.ratePerPiece,
      salaryAmount,
      date: entryDate,
    } as any);

    await this.updateDiamondStatusByWorkType(data.diamondId, data.workType);

    const populated = await workEntryRepository.findById((workEntry._id as any).toString());
    return populated!;
  }

  private async updateDiamondStatusByWorkType(diamondId: string, workType: WorkType): Promise<void> {
    let newStatus: DiamondStatus;

    switch (workType) {
      case WorkType.CUTTING:
        newStatus = DiamondStatus.IN_PROGRESS;
        break;
      case WorkType.POLISHING:
        newStatus = DiamondStatus.IN_PROGRESS;
        break;
      case WorkType.GRADING:
        newStatus = DiamondStatus.COMPLETED;
        break;
      default:
        return;
    }

    await diamondRepository.updateStatus(diamondId, newStatus);
  }

  async getWorkEntries(query: WorkEntryQuery): Promise<PaginatedResult<IWorkEntry>> {
    return workEntryRepository.searchAndPaginate(query);
  }

  async getWorkEntriesByEmployee(employeeId: string): Promise<IWorkEntry[]> {
    return workEntryRepository.findByEmployee(employeeId);
  }

  static calculateSalary(quantity: number, ratePerPiece: number): number {
    if (quantity <= 0 || ratePerPiece < 0) {
      throw new AppError('Quantity must be > 0 and rate per piece must be >= 0', 400);
    }
    const rateInPaise = Math.round(ratePerPiece * 100);
    const totalInPaise = quantity * rateInPaise;
    return totalInPaise / 100;
  }
}

export const workEntryService = new WorkEntryService();
