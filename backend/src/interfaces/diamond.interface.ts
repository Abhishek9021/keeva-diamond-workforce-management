import { Document } from 'mongoose';

export enum DiamondStatus {
  PENDING = 'Pending',
  IN_PROGRESS = 'In Progress',
  COMPLETED = 'Completed',
}

export interface IDiamond extends Document {
  diamondId: string;
  diamondCode: string;
  caratWeight: number;
  status: DiamondStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateDiamondDto {
  diamondCode: string;
  caratWeight: number;
  status?: DiamondStatus;
}

export interface DiamondQuery {
  search?: string;
  status?: DiamondStatus;
  page?: number;
  limit?: number;
}
