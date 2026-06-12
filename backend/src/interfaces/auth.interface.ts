import { Document } from 'mongoose';

export interface IAdmin extends Document {
  username: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface LoginDto {
  username: string;
  password: string;
}

export interface AuthPayload {
  token: string;
  username: string;
}

export interface JwtPayload {
  id: string;
  username: string;
  iat?: number;
  exp?: number;
}
