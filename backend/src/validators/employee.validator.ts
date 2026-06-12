import { z } from 'zod';

export const createEmployeeSchema = z.object({
  employeeId: z
    .string()
    .min(1, 'Employee ID is required')
    .regex(/^EMP\d{3,}$/, 'Employee ID must follow pattern EMP001, EMP002, etc.'),
  name: z
    .string()
    .min(1, 'Name is required')
    .max(100, 'Name must be less than 100 characters'),
  department: z
    .string()
    .min(1, 'Department is required')
    .max(50, 'Department must be less than 50 characters'),
  joiningDate: z
    .string()
    .min(1, 'Joining date is required')
    .refine((date) => !isNaN(Date.parse(date)), 'Invalid date format')
    .refine((date) => new Date(date) <= new Date(), 'Joining date cannot be in the future'),
});

export type CreateEmployeeInput = z.infer<typeof createEmployeeSchema>;
