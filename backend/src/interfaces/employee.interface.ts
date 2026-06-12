import { Document } from 'mongoose';

export interface IEmployee extends Document {
  employeeId: string;
  name: string;
  department: string;
  joiningDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateEmployeeDto {
  employeeId: string;
  name: string;
  department: string;
  joiningDate: string;
}

export interface EmployeeQuery {
  search?: string;
  page?: number;
  limit?: number;
}
