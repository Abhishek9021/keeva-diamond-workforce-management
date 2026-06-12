import { connectTestDB, closeTestDB, clearTestDB } from './setup';
import { WorkEntryService } from '../services/workEntry.service';
import Employee from '../models/employee.model';
import Diamond from '../models/diamond.model';
import { DiamondStatus } from '../interfaces/diamond.interface';
import { WorkType } from '../interfaces/workEntry.interface';

const workEntryService = new WorkEntryService();

beforeAll(async () => {
  await connectTestDB();
});

afterAll(async () => {
  await closeTestDB();
});

afterEach(async () => {
  await clearTestDB();
});

describe('WorkEntryService', () => {
  let employeeId: string;
  let diamondId: string;

  beforeEach(async () => {
    const employee = await Employee.create({
      employeeId: 'EMP001',
      name: 'Rajesh Kumar',
      department: 'Cutting',
      joiningDate: new Date('2024-01-15'),
    });
    employeeId = (employee._id as any).toString();

    const diamond = await Diamond.create({
      diamondCode: 'DIA001',
      caratWeight: 2.5,
      status: DiamondStatus.PENDING,
    });
    diamondId = (diamond._id as any).toString();
  });

  describe('createWorkEntry', () => {
    it('should create a work entry and calculate salary', async () => {
      const workEntry = await workEntryService.createWorkEntry({
        employeeId: employeeId.toString(),
        diamondId: diamondId.toString(),
        workType: WorkType.CUTTING,
        quantity: 100,
        ratePerPiece: 5,
        date: '2024-03-15',
      });

      expect(workEntry).toBeDefined();
      expect(workEntry.salaryAmount).toBe(500);
      expect(workEntry.quantity).toBe(100);
      expect(workEntry.ratePerPiece).toBe(5);
    });

    it('should update diamond status to In Progress for Cutting', async () => {
      await workEntryService.createWorkEntry({
        employeeId: employeeId.toString(),
        diamondId: diamondId.toString(),
        workType: WorkType.CUTTING,
        quantity: 50,
        ratePerPiece: 10,
        date: '2024-03-15',
      });

      const diamond = await Diamond.findById(diamondId);
      expect(diamond!.status).toBe(DiamondStatus.IN_PROGRESS);
    });

    it('should keep diamond status as In Progress for Polishing', async () => {
      await workEntryService.createWorkEntry({
        employeeId: employeeId.toString(),
        diamondId: diamondId.toString(),
        workType: WorkType.CUTTING,
        quantity: 50,
        ratePerPiece: 10,
        date: '2024-03-15',
      });

      await workEntryService.createWorkEntry({
        employeeId: employeeId.toString(),
        diamondId: diamondId.toString(),
        workType: WorkType.POLISHING,
        quantity: 30,
        ratePerPiece: 8,
        date: '2024-03-16',
      });

      const diamond = await Diamond.findById(diamondId);
      expect(diamond!.status).toBe(DiamondStatus.IN_PROGRESS);
    });

    it('should update diamond status to Completed for Grading', async () => {
      await workEntryService.createWorkEntry({
        employeeId: employeeId.toString(),
        diamondId: diamondId.toString(),
        workType: WorkType.GRADING,
        quantity: 20,
        ratePerPiece: 15,
        date: '2024-03-17',
      });

      const diamond = await Diamond.findById(diamondId);
      expect(diamond!.status).toBe(DiamondStatus.COMPLETED);
    });

    it('should throw error for non-existent employee', async () => {
      await expect(workEntryService.createWorkEntry({
        employeeId: '507f1f77bcf86cd799439099',
        diamondId: diamondId.toString(),
        workType: WorkType.CUTTING,
        quantity: 50,
        ratePerPiece: 10,
        date: '2024-03-15',
      })).rejects.toThrow('Employee not found');
    });

    it('should throw error for non-existent diamond', async () => {
      await expect(workEntryService.createWorkEntry({
        employeeId: employeeId.toString(),
        diamondId: '507f1f77bcf86cd799439099',
        workType: WorkType.CUTTING,
        quantity: 50,
        ratePerPiece: 10,
        date: '2024-03-15',
      })).rejects.toThrow('Diamond not found');
    });
  });
});
