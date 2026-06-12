import { Model, FilterQuery, Document } from 'mongoose';
import { PaginationMeta } from '../interfaces/common.interface';

export interface PaginatedResult<T> {
  data: T[];
  pagination: PaginationMeta;
}

export class BaseRepository<T extends Document> {
  protected model: Model<T>;

  constructor(model: Model<T>) {
    this.model = model;
  }

  async create(data: Partial<T>): Promise<T> {
    const document = new this.model(data);
    return document.save();
  }

  async findById(id: string): Promise<T | null> {
    return this.model.findById(id);
  }

  async findOne(filter: FilterQuery<T>): Promise<T | null> {
    return this.model.findOne(filter);
  }

  async findAll(filter: FilterQuery<T> = {}): Promise<T[]> {
    return this.model.find(filter);
  }

  async findPaginated(
    filter: FilterQuery<T>,
    page: number = 1,
    limit: number = 10,
    sort: Record<string, 1 | -1> = { createdAt: -1 }
  ): Promise<PaginatedResult<T>> {
    const skip = (page - 1) * limit;
    const total = await this.model.countDocuments(filter);
    const data = await this.model
      .find(filter)
      .sort(sort)
      .skip(skip)
      .limit(limit);

    const totalPages = Math.ceil(total / limit);

    return {
      data,
      pagination: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    };
  }

  async count(filter: FilterQuery<T> = {}): Promise<number> {
    if (Object.keys(filter).length === 0) {
      return this.model.estimatedDocumentCount();
    }
    return this.model.countDocuments(filter);
  }

  async updateById(id: string, data: Partial<T>): Promise<T | null> {
    return this.model.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  }

  async deleteById(id: string): Promise<T | null> {
    return this.model.findByIdAndDelete(id);
  }
}
