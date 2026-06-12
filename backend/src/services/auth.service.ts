import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Admin from '../models/admin.model';
import { LoginDto, AuthPayload, JwtPayload } from '../interfaces/auth.interface';
import { AppError } from '../utils/errors';
import { env } from '../config/env';

export class AuthService {
  async login(data: LoginDto): Promise<AuthPayload> {
    const admin = await Admin.findOne({ username: data.username.toLowerCase() });
    if (!admin) {
      throw new AppError('Invalid credentials', 401);
    }

    const isPasswordValid = await bcrypt.compare(data.password, admin.password);
    if (!isPasswordValid) {
      throw new AppError('Invalid credentials', 401);
    }

    const payload: JwtPayload = {
      id: (admin._id as any).toString(),
      username: admin.username,
    };

    const token = jwt.sign(payload, env.JWT_SECRET, {
      expiresIn: env.JWT_EXPIRES_IN as string,
    } as jwt.SignOptions);

    return {
      token,
      username: admin.username,
    };
  }

  verifyToken(token: string): JwtPayload {
    try {
      return jwt.verify(token, env.JWT_SECRET) as JwtPayload;
    } catch {
      throw new AppError('Invalid or expired token', 401);
    }
  }
}

export const authService = new AuthService();
