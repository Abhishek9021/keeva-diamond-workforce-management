import mongoose, { Schema } from 'mongoose';
import { IDiamond, DiamondStatus } from '../interfaces/diamond.interface';

const diamondSchema = new Schema<IDiamond>(
  {
    diamondCode: {
      type: String,
      required: [true, 'Diamond code is required'],
      unique: true,
      trim: true,
      index: true,
    },
    caratWeight: {
      type: Number,
      required: [true, 'Carat weight is required'],
      min: [0.01, 'Carat weight must be greater than 0'],
    },
    status: {
      type: String,
      enum: Object.values(DiamondStatus),
      default: DiamondStatus.PENDING,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

diamondSchema.virtual('diamondId').get(function () {
  return this._id.toString();
});
diamondSchema.index({ diamondCode: 'text' });
diamondSchema.index({ status: 1 });

const Diamond = mongoose.model<IDiamond>('Diamond', diamondSchema);

export default Diamond;
