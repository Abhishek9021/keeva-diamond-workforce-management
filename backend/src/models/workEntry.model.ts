import mongoose, { Schema } from 'mongoose';
import { IWorkEntry, WorkType } from '../interfaces/workEntry.interface';

const workEntrySchema = new Schema<IWorkEntry>(
  {
    employeeId: {
      type: Schema.Types.ObjectId,
      ref: 'Employee',
      required: [true, 'Employee ID is required'],
      index: true,
    },
    diamondId: {
      type: Schema.Types.ObjectId,
      ref: 'Diamond',
      required: [true, 'Diamond ID is required'],
      index: true,
    },
    workType: {
      type: String,
      enum: Object.values(WorkType),
      required: [true, 'Work type is required'],
    },
    quantity: {
      type: Number,
      required: [true, 'Quantity is required'],
      min: [1, 'Quantity must be greater than 0'],
    },
    ratePerPiece: {
      type: Number,
      required: [true, 'Rate per piece is required'],
      min: [0, 'Rate per piece must be greater than or equal to 0'],
    },
    salaryAmount: {
      type: Number,
      required: true,
    },
    date: {
      type: Date,
      required: [true, 'Date is required'],
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Pre-save hook: auto-calculate salaryAmount with precision
workEntrySchema.pre('save', function (next) {
  // Use integer arithmetic (paise) to prevent floating-point precision loss
  const rateInPaise = Math.round(this.ratePerPiece * 100);
  const totalInPaise = this.quantity * rateInPaise;
  this.salaryAmount = totalInPaise / 100;
  next();
});

// Compound index for filtering
workEntrySchema.index({ employeeId: 1, date: -1 });
workEntrySchema.index({ workType: 1 });
workEntrySchema.index({ date: -1, createdAt: -1 });
workEntrySchema.index({ salaryAmount: -1 });

// Composite UNIQUE index for idempotency
workEntrySchema.index({ employeeId: 1, diamondId: 1, workType: 1, date: 1 }, { unique: true });

const WorkEntry = mongoose.model<IWorkEntry>('WorkEntry', workEntrySchema);

export default WorkEntry;
