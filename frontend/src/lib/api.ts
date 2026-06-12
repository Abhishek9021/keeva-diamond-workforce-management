import api from './axios';
import {
  ApiResponse,
  PaginatedApiResponse,
  Employee,
  CreateEmployeeDto,
  Diamond,
  CreateDiamondDto,
  WorkEntry,
  CreateWorkEntryDto,
  SalaryReport,
  DashboardStats,
  ChartData,
  AuthResponse,
} from '@/types';

// Auth
export const authApi = {
  login: (username: string, password: string) =>
    api.post<ApiResponse<AuthResponse>>('/auth/login', { username, password }),
};

// Employees
export const employeeApi = {
  getAll: (params?: { search?: string; page?: number; limit?: number }) =>
    api.get<PaginatedApiResponse<Employee>>('/employees', { params }),
  
  getList: () =>
    api.get<ApiResponse<Employee[]>>('/employees/list'),

  getById: (id: string) =>
    api.get<ApiResponse<Employee>>(`/employees/${id}`),

  create: (data: CreateEmployeeDto) =>
    api.post<ApiResponse<Employee>>('/employees', data),
};

// Diamonds
export const diamondApi = {
  getAll: (params?: { search?: string; status?: string; page?: number; limit?: number }) =>
    api.get<PaginatedApiResponse<Diamond>>('/diamonds', { params }),

  getList: () =>
    api.get<ApiResponse<Diamond[]>>('/diamonds/list'),

  getById: (id: string) =>
    api.get<ApiResponse<Diamond>>(`/diamonds/${id}`),

  create: (data: CreateDiamondDto) =>
    api.post<ApiResponse<Diamond>>('/diamonds', data),
};

// Work Entries
export const workEntryApi = {
  getAll: (params?: {
    employeeId?: string;
    workType?: string;
    date?: string;
    startDate?: string;
    endDate?: string;
    page?: number;
    limit?: number;
  }) => api.get<PaginatedApiResponse<WorkEntry>>('/work-entries', { params }),

  create: (data: CreateWorkEntryDto) =>
    api.post<ApiResponse<WorkEntry>>('/work-entries', data),
};

// Salary
export const salaryApi = {
  getAll: () =>
    api.get<ApiResponse<SalaryReport[]>>('/salary'),

  getByEmployee: (employeeId: string) =>
    api.get<ApiResponse<SalaryReport>>(`/salary/${employeeId}`),
};

// Dashboard
export const dashboardApi = {
  getStats: () =>
    api.get<ApiResponse<DashboardStats>>('/dashboard'),

  getCharts: () =>
    api.get<ApiResponse<ChartData>>('/dashboard/charts'),

  getAggregatedStats: () =>
    api.get<ApiResponse<DashboardStats & { charts: ChartData }>>('/dashboard/stats'),
};
