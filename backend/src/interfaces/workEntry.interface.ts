import { Document, Types } from 'mongoose';

export enum WorkType {
  CUTTING = 'Cutting',
  POLISHING = 'Polishing',
  GRADING = 'Grading',
}

export interface IWorkEntry extends Document {
  employeeId: Types.ObjectId;
  diamondId: Types.ObjectId;
  workType: WorkType;
  quantity: number;
  ratePerPiece: number;
  salaryAmount: number;
  date: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateWorkEntryDto {
  employeeId: string;
  diamondId: string;
  workType: WorkType;
  quantity: number;
  ratePerPiece: number;
  date: string;
}

export interface WorkEntryQuery {
  employeeId?: string;
  diamondId?: string;
  workType?: WorkType;
  date?: string;
  startDate?: string;
  endDate?: string;
  page?: number;
  limit?: number;
}
