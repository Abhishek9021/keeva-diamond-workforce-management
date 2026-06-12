export interface Employee {
  _id: string;
  employeeId: string;
  name: string;
  department: string;
  joiningDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateEmployeeDto {
  employeeId: string;
  name: string;
  department: string;
  joiningDate: string;
}

export interface Diamond {
  _id: string;
  diamondCode: string;
  caratWeight: number;
  status: 'Pending' | 'In Progress' | 'Completed';
  createdAt: string;
  updatedAt: string;
}

export interface CreateDiamondDto {
  diamondCode: string;
  caratWeight: number;
  status?: 'Pending' | 'In Progress' | 'Completed';
}

export interface WorkEntry {
  _id: string;
  employeeId: Employee | string;
  diamondId: Diamond | string;
  workType: 'Cutting' | 'Polishing' | 'Grading';
  quantity: number;
  ratePerPiece: number;
  salaryAmount: number;
  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateWorkEntryDto {
  employeeId: string;
  diamondId: string;
  workType: 'Cutting' | 'Polishing' | 'Grading';
  quantity: number;
  ratePerPiece: number;
  date: string;
}

export interface SalaryReport {
  employeeId: string;
  employeeName: string;
  totalSalary: number;
  totalEntries: number;
  totalQuantity: number;
  breakdown: {
    Cutting: number;
    Polishing: number;
    Grading: number;
  };
}

export interface DashboardStats {
  totalEmployees: number;
  totalDiamonds: number;
  totalWorkEntries: number;
  totalSalaryPaid: number;
}

export interface ChartData {
  workTypeDistribution: { _id: string; count: number }[];
  monthlySalary: { _id: { year: number; month: number }; totalSalary: number; count: number }[];
  diamondStatusDistribution: { _id: string; count: number }[];
  topEmployees: {
    _id: string;
    employeeName: string;
    totalEntries: number;
    quantityProcessed: number;
    totalSalary: number;
  }[];
  recentActivity: {
    _id: string;
    workType: string;
    date: string;
    employeeId: { _id: string; name: string };
    diamondId: { _id: string; diamondCode: string };
  }[];
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedApiResponse<T> {
  success: boolean;
  data: T[];
  pagination: PaginationMeta;
}

export interface AuthResponse {
  token: string;
  username: string;
}
