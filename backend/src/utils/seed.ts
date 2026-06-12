import mongoose from 'mongoose';
import Admin from '../models/admin.model';
import Employee from '../models/employee.model';
import Diamond from '../models/diamond.model';
import WorkEntry from '../models/workEntry.model';
import { env } from '../config/env';
import { DiamondStatus } from '../interfaces/diamond.interface';

export const seedAdmin = async (): Promise<void> => {
  try {
    const existingAdmin = await Admin.findOne({ username: env.ADMIN_USERNAME });
    if (!existingAdmin) {
      await Admin.create({
        username: env.ADMIN_USERNAME,
        password: env.ADMIN_PASSWORD,
      });
      console.log(' Default admin user created');
    }
  } catch (error) {
    console.error('Error seeding admin:', error);
  }
};

export const seedDemoData = async (): Promise<void> => {
  try {
    await Employee.deleteMany({});
    await Diamond.deleteMany({});
    await WorkEntry.deleteMany({});

    // Seed 5 employees
    const employees = await Employee.insertMany([
      { employeeId: 'EMP001', name: 'Rajesh Kumar', department: 'Cutting', joiningDate: new Date('2023-01-15') },
      { employeeId: 'EMP002', name: 'Priya Sharma', department: 'Polishing', joiningDate: new Date('2023-03-20') },
      { employeeId: 'EMP003', name: 'Amit Patel', department: 'Grading', joiningDate: new Date('2023-06-10') },
      { employeeId: 'EMP004', name: 'Sunita Devi', department: 'Cutting', joiningDate: new Date('2023-09-01') },
      { employeeId: 'EMP005', name: 'Vikram Singh', department: 'Polishing', joiningDate: new Date('2024-01-05') },
    ]);

    // Seed 15 diamonds
    const diamondsData = [];
    for (let i = 1; i <= 15; i++) {
      diamondsData.push({
        diamondCode: `DIA${i.toString().padStart(3, '0')}`,
        caratWeight: parseFloat((Math.random() * (5 - 0.5) + 0.5).toFixed(2)),
        status: DiamondStatus.PENDING,
      });
    }
    const diamonds = await Diamond.insertMany(diamondsData);

    // Generate 50 work entries
    const workTypes = ['Cutting', 'Polishing', 'Grading'];
    const rates = { Cutting: 10, Polishing: 15, Grading: 20 };

    const workEntriesData = [];
    const now = new Date();

    for (let i = 0; i < 50; i++) {
      const emp = employees[Math.floor(Math.random() * employees.length)];
      const dia = diamonds[Math.floor(Math.random() * diamonds.length)];

      let wType = emp.department;
      if (Math.random() > 0.8) {
        wType = workTypes[Math.floor(Math.random() * workTypes.length)];
      }

      const qty = Math.floor(Math.random() * 50) + 10;
      const rate = rates[wType as keyof typeof rates] || 5;

      const date = new Date(now.getTime() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000);

      workEntriesData.push({
        employeeId: emp._id,
        diamondId: dia._id,
        workType: wType,
        quantity: qty,
        ratePerPiece: rate,
        salaryAmount: qty * rate,
        date: date,
      });
    }
    for (const entryData of workEntriesData) {
      const entry = new WorkEntry(entryData);
      await entry.save();
    }

    console.log(`Seeded 5 employees, 15 diamonds, and 50 work entries`);
  } catch (error) {
    console.error('Error seeding demo data:', error);
  }
};

if (require.main === module) {
  mongoose.connect(env.MONGODB_URI).then(async () => {
    await seedAdmin();
    await seedDemoData();
    console.log('Seeding complete!');
    process.exit(0);
  });
}
