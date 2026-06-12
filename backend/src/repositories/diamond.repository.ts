import { FilterQuery } from 'mongoose';
import { BaseRepository, PaginatedResult } from './base.repository';
import Diamond from '../models/diamond.model';
import { IDiamond, DiamondQuery, DiamondStatus } from '../interfaces/diamond.interface';

export class DiamondRepository extends BaseRepository<IDiamond> {
  constructor() {
    super(Diamond);
  }

  async findByDiamondCode(diamondCode: string): Promise<IDiamond | null> {
    return this.model.findOne({ diamondCode });
  }

  async updateStatus(id: string, status: DiamondStatus): Promise<IDiamond | null> {
    return this.model.findByIdAndUpdate(id, { status }, { new: true });
  }

  async searchAndPaginate(query: DiamondQuery): Promise<PaginatedResult<IDiamond>> {
    const { search, status, page = 1, limit = 10 } = query;
    const filter: FilterQuery<IDiamond> = {};

    if (search) {
      filter.diamondCode = { $regex: search, $options: 'i' };
    }

    if (status) {
      filter.status = status;
    }

    return this.findPaginated(filter, page, limit);
  }
}

export const diamondRepository = new DiamondRepository();
