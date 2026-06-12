import { connectTestDB, closeTestDB, clearTestDB } from './setup';
import { EmployeeService } from '../services/employee.service';
import Employee from '../models/employee.model';

const employeeService = new EmployeeService();

beforeAll(async () => {
  await connectTestDB();
});

afterAll(async () => {
  await closeTestDB();
});

afterEach(async () => {
  await clearTestDB();
});

describe('EmployeeService', () => {
  const validEmployee = {
    employeeId: 'EMP001',
    name: 'Rajesh Kumar',
    department: 'Cutting',
    joiningDate: '2024-01-15',
  };

  describe('createEmployee', () => {
    it('should create a new employee successfully', async () => {
      const employee = await employeeService.createEmployee(validEmployee);
      
      expect(employee).toBeDefined();
      expect(employee.employeeId).toBe('EMP001');
      expect(employee.name).toBe('Rajesh Kumar');
      expect(employee.department).toBe('Cutting');
    });

    it('should throw error for duplicate employeeId', async () => {
      await employeeService.createEmployee(validEmployee);
      
      await expect(employeeService.createEmployee(validEmployee))
        .rejects.toThrow('Employee with ID EMP001 already exists');
    });
  });

  describe('getEmployees', () => {
    beforeEach(async () => {
      await Employee.insertMany([
        { employeeId: 'EMP001', name: 'Rajesh Kumar', department: 'Cutting', joiningDate: new Date('2024-01-15') },
        { employeeId: 'EMP002', name: 'Priya Sharma', department: 'Polishing', joiningDate: new Date('2024-03-20') },
        { employeeId: 'EMP003', name: 'Amit Patel', department: 'Grading', joiningDate: new Date('2024-06-10') },
      ]);
    });

    it('should return paginated employees', async () => {
      const result = await employeeService.getEmployees({ page: 1, limit: 10 });
      
      expect(result.data).toHaveLength(3);
      expect(result.pagination.total).toBe(3);
    });

    it('should search employees by name', async () => {
      const result = await employeeService.getEmployees({ search: 'Rajesh', page: 1, limit: 10 });
      
      expect(result.data).toHaveLength(1);
      expect(result.data[0].name).toBe('Rajesh Kumar');
    });

    it('should paginate correctly', async () => {
      const result = await employeeService.getEmployees({ page: 1, limit: 2 });
      
      expect(result.data).toHaveLength(2);
      expect(result.pagination.totalPages).toBe(2);
      expect(result.pagination.hasNextPage).toBe(true);
    });
  });

  describe('getEmployeeById', () => {
    it('should return employee by ID', async () => {
      const created = await employeeService.createEmployee(validEmployee);
      const found = await employeeService.getEmployeeById((created._id as any).toString());
      
      expect(found.employeeId).toBe('EMP001');
    });

    it('should throw error for non-existent employee', async () => {
      await expect(employeeService.getEmployeeById('507f1f77bcf86cd799439011'))
        .rejects.toThrow('Employee not found');
    });
  });
});
