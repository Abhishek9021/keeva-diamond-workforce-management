import { z } from 'zod';
import { WorkType } from '../interfaces/workEntry.interface';

export const createWorkEntrySchema = z.object({
  employeeId: z
    .string()
    .min(1, 'Employee ID is required'),
  diamondId: z
    .string()
    .min(1, 'Diamond ID is required'),
  workType: z.nativeEnum(WorkType, {
    errorMap: () => ({ message: 'Work type must be Cutting, Polishing, or Grading' }),
  }),
  quantity: z
    .number()
    .int('Quantity must be a whole number')
    .positive('Quantity must be greater than 0'),
  ratePerPiece: z
    .number()
    .min(0, 'Rate per piece must be greater than or equal to 0'),
  date: z
    .string()
    .min(1, 'Date is required')
    .refine((date) => !isNaN(Date.parse(date)), 'Invalid date format')
    .refine((date) => new Date(date) <= new Date(), 'Work entry date cannot be in the future'),
});

export type CreateWorkEntryInput = z.infer<typeof createWorkEntrySchema>;
