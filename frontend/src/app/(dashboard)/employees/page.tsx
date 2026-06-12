'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { Plus, Search, Users, Eye, ChevronLeft, ChevronRight, Scissors, Sparkles, Star, ShieldCheck, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from '@/components/ui/dialog';
import { employeeApi } from '@/lib/api';
import { Employee, PaginationMeta } from '@/types';
import { Paginator } from '@/components/ui/paginator';
import { formatDate } from '@/lib/utils';
import { useDebounce } from '@/hooks/use-debounce';
import { toast } from 'sonner';


function DeptBadge({ dept }: { dept: string }) {
  const deptMap: Record<string, { cls: string; label: string; icon: React.ElementType }> = {
    Cutting: { cls: 'dept-badge cutting', label: 'Cutting', icon: Scissors },
    Polishing: { cls: 'dept-badge polishing', label: 'Polishing', icon: Sparkles },
    Grading: { cls: 'dept-badge grading', label: 'Grading', icon: Star },
    'Quality Control': { cls: 'dept-badge quality-control', label: 'QC', icon: ShieldCheck },
    Management: { cls: 'dept-badge management', label: 'Management', icon: Building2 },
  };
  const d = deptMap[dept] || { cls: 'dept-badge default', label: dept, icon: Users };
  const Icon = d.icon;
  return (
    <span className={d.cls}>
      <Icon className="w-3.5 h-3.5 mr-1 inline-block" />
      {d.label}
    </span>
  );
}

export default function EmployeesPage() {
  const isMounted = React.useRef(true);
  useEffect(() => {
    isMounted.current = true;
    return () => { isMounted.current = false; };
  }, []);

  const [employees, setEmployees] = useState<Employee[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const debouncedSearch = useDebounce(search, 300);

  const [form, setForm] = useState({ employeeId: '', name: '', department: '', joiningDate: '' });

  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    try {
      const res = await employeeApi.getAll({ search: debouncedSearch, page, limit: 10 });
      if (isMounted.current) {
        setEmployees(res.data.data);
        setPagination(res.data.pagination);
      }
    } catch {
      if (isMounted.current) {
        toast.error('Failed to fetch employees');
      }
    } finally {
      if (isMounted.current) {
        setLoading(false);
      }
    }
  }, [debouncedSearch, page]);

  useEffect(() => {
    // Prevent fetching if search is currently being debounced
    if (search !== debouncedSearch) return;
    fetchEmployees();
  }, [fetchEmployees, search, debouncedSearch, page]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      await employeeApi.create(form);
      toast.success('Employee created successfully');
      setDialogOpen(false);
      setForm({ employeeId: '', name: '', department: '', joiningDate: '' });
      fetchEmployees();
    } catch (error: any) {
      const data = error.response?.data;
      if (data?.errors && data.errors.length > 0) {
        toast.error(data.errors[0].message);
      } else {
        toast.error(data?.message || 'Failed to create employee');
      }
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="space-y-4">

      <div className="erp-page-toolbar">
        <div className="flex items-center gap-3">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-xl flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 4px 12px rgba(99,102,241,0.35)' }}
          >
            <Users className="h-4.5 w-4.5 text-white" style={{ width: '18px', height: '18px' }} />
          </div>
          <div>
            <h2>Employee Management</h2>
            <p>Manage your workforce and employee records</p>
          </div>
        </div>
        <Button onClick={() => setDialogOpen(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Employee
        </Button>
      </div>


      <div
        className="flex items-center gap-3 px-4 py-2.5 rounded-xl"
        style={{
          background: '#ffffff',
          border: '1px solid #e0e7ff',
          boxShadow: '0 1px 3px rgba(99,102,241,0.06)',
        }}
      >
        <Search className="h-4 w-4 flex-shrink-0" style={{ color: '#a5b4fc' }} />
        <Input
          type="text"
          placeholder="Search employees by name, ID or department…"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="flex-1 h-8 text-sm border-0 shadow-none bg-transparent focus-visible:ring-0 px-0 text-slate-700 placeholder:text-slate-400"
        />
        {pagination && (
          <span
            className="flex-shrink-0 text-xs font-semibold px-3 py-1 rounded-full"
            style={{ background: '#eef2ff', color: '#6366f1', border: '1px solid #e0e7ff' }}
          >
            {pagination.total} employee{pagination.total !== 1 ? 's' : ''}
          </span>
        )}
      </div>


      <div className="erp-table-wrapper">
        <div className="overflow-x-auto">
          <table className="erp-table">
            <thead>
              <tr>
                <th style={{ width: '44px' }}>#</th>
                <th>Employee ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Joining Date</th>
                <th style={{ width: '100px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    <td><Skeleton className="h-4 w-6" /></td>
                    <td><Skeleton className="h-4 w-20" /></td>
                    <td><Skeleton className="h-4 w-32" /></td>
                    <td><Skeleton className="h-4 w-24" /></td>
                    <td><Skeleton className="h-4 w-28" /></td>
                    <td><Skeleton className="h-4 w-16" /></td>
                  </tr>
                ))
              ) : employees.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <div className="erp-empty-state">
                      <Users />
                      <p>No employees found</p>
                      <p className="sub-text">Try adjusting your search or add a new employee</p>
                    </div>
                  </td>
                </tr>
              ) : (
                employees.map((emp, idx) => (
                  <tr key={emp._id}>
                    <td className="text-xs font-mono" style={{ color: '#a5b4fc' }}>{(page - 1) * 10 + idx + 1}</td>
                    <td>
                      <span className="code-chip">{emp.employeeId}</span>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div
                          className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg text-white text-[10px] font-bold"
                          style={{
                            background: `hsl(${(emp.name.charCodeAt(0) * 37) % 360}, 65%, 55%)`,
                          }}
                        >
                          {emp.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="font-semibold text-slate-900">{emp.name}</span>
                      </div>
                    </td>
                    <td>
                      <DeptBadge dept={emp.department} />
                    </td>
                    <td className="text-slate-600 text-sm">{formatDate(emp.joiningDate)}</td>
                    <td>
                      <Link href={`/employees/${emp._id}`}>
                        <Button variant="ghost" size="sm" className="gap-1 text-xs h-7 hover:bg-indigo-50 hover:text-indigo-700">
                          <Eye className="h-3 w-3" />
                          View
                        </Button>
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {pagination && pagination.totalPages > 0 && (
          <Paginator meta={pagination} onPageChange={setPage} />
        )}
      </div>


      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Employee</DialogTitle>
            <DialogDescription>Create a new employee record in the system</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreate}>
            <div className="grid gap-5 py-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="empId">Employee ID</Label>
                  <Input id="empId" placeholder="EMP001" value={form.employeeId}
                    onChange={(e) => setForm({ ...form, employeeId: e.target.value })} required />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="empName">Full Name</Label>
                  <Input id="empName" placeholder="Rajesh Kumar" value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="empDept">Department</Label>
                  <Select value={form.department} onValueChange={(v) => setForm({ ...form, department: v })}>
                    <SelectTrigger id="empDept">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Cutting"><div className="flex items-center"><Scissors className="w-4 h-4 mr-2" /> Cutting</div></SelectItem>
                      <SelectItem value="Polishing"><div className="flex items-center"><Sparkles className="w-4 h-4 mr-2" /> Polishing</div></SelectItem>
                      <SelectItem value="Grading"><div className="flex items-center"><Star className="w-4 h-4 mr-2" /> Grading</div></SelectItem>
                      <SelectItem value="Quality Control"><div className="flex items-center"><ShieldCheck className="w-4 h-4 mr-2" /> Quality Control</div></SelectItem>
                      <SelectItem value="Management"><div className="flex items-center"><Building2 className="w-4 h-4 mr-2" /> Management</div></SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="empDate">Joining Date</Label>
                  <Input id="empDate" type="date" value={form.joiningDate}
                    onChange={(e) => setForm({ ...form, joiningDate: e.target.value })} required />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={formLoading}>
                {formLoading ? 'Creating...' : 'Create Employee'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
