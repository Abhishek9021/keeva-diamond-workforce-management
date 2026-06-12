import { WorkEntryService } from '../services/workEntry.service';

describe('Salary Calculation', () => {
  describe('WorkEntryService.calculateSalary', () => {
    it('should correctly calculate salary as quantity × ratePerPiece', () => {
      expect(WorkEntryService.calculateSalary(100, 5)).toBe(500);
    });

    it('should handle decimal rates', () => {
      expect(WorkEntryService.calculateSalary(50, 7.5)).toBe(375);
    });

    it('should handle large quantities', () => {
      expect(WorkEntryService.calculateSalary(10000, 3)).toBe(30000);
    });

    it('should handle small rates', () => {
      expect(WorkEntryService.calculateSalary(200, 0.5)).toBe(100);
    });

    it('should return exact calculation for typical values', () => {
      // Example from requirements: Quantity = 100, Rate = ₹5, Salary = ₹500
      const salary = WorkEntryService.calculateSalary(100, 5);
      expect(salary).toBe(500);
    });

    it('should throw error for zero quantity', () => {
      expect(() => WorkEntryService.calculateSalary(0, 5)).toThrow('Quantity and rate per piece must be greater than 0');
    });

    it('should throw error for negative quantity', () => {
      expect(() => WorkEntryService.calculateSalary(-10, 5)).toThrow('Quantity and rate per piece must be greater than 0');
    });

    it('should throw error for zero rate', () => {
      expect(() => WorkEntryService.calculateSalary(100, 0)).toThrow('Quantity and rate per piece must be greater than 0');
    });

    it('should throw error for negative rate', () => {
      expect(() => WorkEntryService.calculateSalary(100, -5)).toThrow('Quantity and rate per piece must be greater than 0');
    });
  });
});
