export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: PaginationMeta;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface PaginationQuery {
  page?: number;
  limit?: number;
}

export interface DashboardStats {
  totalEmployees: number;
  totalDiamonds: number;
  totalWorkEntries: number;
  totalSalaryPaid: number;
}

export interface SalaryResponse {
  employeeId: string;
  employeeName: string;
  totalSalary: number;
  totalEntries: number;
}
