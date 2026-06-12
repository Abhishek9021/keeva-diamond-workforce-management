import { diamondRepository } from '../repositories/diamond.repository';
import { IDiamond, DiamondQuery, CreateDiamondDto, DiamondStatus } from '../interfaces/diamond.interface';
import { PaginatedResult } from '../repositories/base.repository';
import { AppError } from '../utils/errors';

export class DiamondService {
  async createDiamond(data: CreateDiamondDto): Promise<IDiamond> {
    const existing = await diamondRepository.findByDiamondCode(data.diamondCode);
    if (existing) {
      throw new AppError(`Diamond with code ${data.diamondCode} already exists`, 409);
    }

    return diamondRepository.create({
      diamondCode: data.diamondCode,
      caratWeight: data.caratWeight,
      status: data.status || DiamondStatus.PENDING,
    } as any);
  }

  async getDiamonds(query: DiamondQuery): Promise<PaginatedResult<IDiamond>> {
    return diamondRepository.searchAndPaginate(query);
  }

  async getDiamondById(id: string): Promise<IDiamond> {
    const diamond = await diamondRepository.findById(id);
    if (!diamond) {
      throw new AppError('Diamond not found', 404);
    }
    return diamond;
  }

  async updateDiamondStatus(id: string, status: DiamondStatus): Promise<IDiamond> {
    const diamond = await diamondRepository.updateStatus(id, status);
    if (!diamond) {
      throw new AppError('Diamond not found', 404);
    }
    return diamond;
  }

  async getAllDiamonds(): Promise<IDiamond[]> {
    return diamondRepository.findAll();
  }
}

export const diamondService = new DiamondService();
