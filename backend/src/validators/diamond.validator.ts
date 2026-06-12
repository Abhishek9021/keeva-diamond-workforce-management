import { z } from 'zod';
import { DiamondStatus } from '../interfaces/diamond.interface';

export const createDiamondSchema = z.object({
  diamondCode: z
    .string()
    .min(1, 'Diamond code is required')
    .regex(/^DIA\d{3,}$/, 'Diamond code must follow pattern DIA001, DIA002, etc.'),
  caratWeight: z
    .number()
    .positive('Carat weight must be greater than 0')
    .max(1000, 'Carat weight seems unreasonably large'),
  status: z
    .nativeEnum(DiamondStatus)
    .optional()
    .default(DiamondStatus.PENDING),
});

export type CreateDiamondInput = z.infer<typeof createDiamondSchema>;
