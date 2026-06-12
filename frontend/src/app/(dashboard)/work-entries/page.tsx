'use client';

import React, { useEffect, useState, useCallback, useRef } from 'react';
import { Plus, ClipboardList, ChevronLeft, ChevronRight, IndianRupee, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { workEntryApi, employeeApi, diamondApi } from '@/lib/api';
import { WorkEntry, Employee, Diamond, PaginationMeta } from '@/types';
import { Paginator } from '@/components/ui/paginator';
import { formatDate, formatCurrency, getWorkTypeColor } from '@/lib/utils';
import { toast } from 'sonner';

export default function WorkEntriesPage() {
  const isMounted = useRef(true);
  useEffect(() => {
    isMounted.current = true;
    return () => { isMounted.current = false; };
  }, []);

  const [entries, setEntries] = useState<WorkEntry[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [diamonds, setDiamonds] = useState<Diamond[]>([]);
  const [filterEmployee, setFilterEmployee] = useState('');
  const [filterWorkType, setFilterWorkType] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formLoading, setFormLoading] = useState(false);

  const [form, setForm] = useState({
    employeeId: '', diamondId: '', workType: '' as string,
    quantity: '', ratePerPiece: '', date: '',
  });

  const salaryPreview = form.quantity && form.ratePerPiece
    ? parseFloat(form.quantity) * parseFloat(form.ratePerPiece) : 0;

  const fetchEntries = useCallback(async () => {
    setLoading(true);
    try {
      const res = await workEntryApi.getAll({
        employeeId: filterEmployee || undefined,
        workType: filterWorkType || undefined,
        page, limit: 10,
      });
      if (isMounted.current) {
        setEntries(res.data.data);
        setPagination(res.data.pagination);
      }
    } catch {
      if (isMounted.current) {
        toast.error('Failed to fetch work entries');
      }
    } finally {
      if (isMounted.current) {
        setLoading(false);
      }
    }
  }, [filterEmployee, filterWorkType, page]);

  useEffect(() => { fetchEntries(); }, [fetchEntries, filterEmployee, filterWorkType, page]);

  useEffect(() => {
    const fetchDropdownData = async () => {
      try {
        const [empRes, diaRes] = await Promise.all([
          employeeApi.getList(),
          diamondApi.getList(),
        ]);
        setEmployees(empRes.data.data);
        setDiamonds(diaRes.data.data);
      } catch { }
    };
    fetchDropdownData();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      await workEntryApi.create({
        employeeId: form.employeeId,
        diamondId: form.diamondId,
        workType: form.workType as 'Cutting' | 'Polishing' | 'Grading',
        quantity: parseInt(form.quantity, 10),
        ratePerPiece: parseFloat(form.ratePerPiece),
        date: form.date,
      });
      toast.success('Work entry created successfully');
      setDialogOpen(false);
      setForm({ employeeId: '', diamondId: '', workType: '', quantity: '', ratePerPiece: '', date: '' });
      fetchEntries();
    } catch (error: any) {
      const data = error.response?.data;
      if (data?.errors && data.errors.length > 0) {
        toast.error(data.errors[0].message);
      } else {
        toast.error(data?.message || 'Failed to create work entry');
      }
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="erp-page-toolbar">
        <div>
          <h2>Work Entries</h2>
          <p>Record and track daily diamond operations</p>
        </div>
        <Button onClick={() => setDialogOpen(true)} className="gap-2 h-9 text-xs">
          <Plus className="h-3.5 w-3.5" /> New Work Entry
        </Button>
      </div>

      <div className="erp-filter-bar">
        <span className="filter-label">
          <Filter className="inline h-3.5 w-3.5 mr-1 -mt-px" />
          Filters:
        </span>
        <Select value={filterEmployee} onValueChange={(v) => {
          setFilterEmployee(v);
          setPage(1);
        }}>
          <SelectTrigger className="w-[180px] h-8 text-xs">
            <SelectValue placeholder="All Employees" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Employees</SelectItem>
            {employees.map(e => (
              <SelectItem key={e._id} value={e._id}>{e.name} ({e.employeeId})</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={filterWorkType} onValueChange={(v) => {
          setFilterWorkType(v);
          setPage(1);
        }}>
          <SelectTrigger className="w-[160px] h-8 text-xs">
            <SelectValue placeholder="All Work Types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Work Types</SelectItem>
            <SelectItem value="Cutting">Cutting</SelectItem>
            <SelectItem value="Polishing">Polishing</SelectItem>
            <SelectItem value="Grading">Grading</SelectItem>
          </SelectContent>
        </Select>
        {pagination && (
          <span className="ml-auto text-xs text-slate-500">
            {pagination.total} record{pagination.total !== 1 ? 's' : ''}
          </span>
        )}
      </div>

      <div className="erp-table-wrapper">
        <div className="overflow-x-auto">
          <table className="erp-table">
            <thead>
              <tr>
                <th style={{ width: '40px' }}>#</th>
                <th>Employee</th>
                <th>Diamond</th>
                <th>Work Type</th>
                <th style={{ textAlign: 'right' }}>Qty</th>
                <th style={{ textAlign: 'right' }}>Rate</th>
                <th style={{ textAlign: 'right' }}>Salary</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    {Array.from({ length: 8 }).map((_, j) => (
                      <td key={j}><Skeleton className="h-4 w-16" /></td>
                    ))}
                  </tr>
                ))
              ) : entries.length === 0 ? (
                <tr>
                  <td colSpan={8}>
                    <div className="erp-empty-state">
                      <ClipboardList />
                      <p>No work entries found</p>
                      <p className="sub-text">Start by creating a new work entry</p>
                    </div>
                  </td>
                </tr>
              ) : entries.map((we, idx) => (
                <tr key={we._id}>
                  <td className="text-xs text-slate-400 font-mono">{(page - 1) * 10 + idx + 1}</td>
                  <td>
                    <div>
                      <p className="font-medium text-slate-900 text-[13px]">
                        {typeof we.employeeId === 'object' ? (we.employeeId as any).name : we.employeeId}
                      </p>
                      <p className="text-[11px] text-slate-400 font-mono">
                        {typeof we.employeeId === 'object' ? (we.employeeId as any).employeeId : ''}
                      </p>
                    </div>
                  </td>
                  <td>
                    <span className="inline-flex items-center px-2 py-0.5 rounded bg-slate-100 text-xs font-mono text-slate-700 border border-slate-200">
                      {typeof we.diamondId === 'object' ? (we.diamondId as any).diamondCode : we.diamondId}
                    </span>
                  </td>
                  <td>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getWorkTypeColor(we.workType)}`}>
                      {we.workType}
                    </span>
                  </td>
                  <td className="text-right font-medium tabular-nums">{we.quantity}</td>
                  <td className="text-right tabular-nums">{formatCurrency(we.ratePerPiece)}</td>
                  <td className="text-right font-semibold text-emerald-700 tabular-nums">{formatCurrency(we.salaryAmount)}</td>
                  <td className="text-slate-500">{formatDate(we.date)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {pagination && pagination.totalPages > 0 && (
          <Paginator meta={pagination} onPageChange={setPage} />
        )}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>New Work Entry</DialogTitle>
            <DialogDescription>Record a daily diamond operation work entry</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreate}>
            <div className="grid gap-6 py-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="flex flex-col gap-2">
                  <Label>Employee</Label>
                  <Select value={form.employeeId} onValueChange={(v) => setForm({ ...form, employeeId: v })}>
                    <SelectTrigger><SelectValue placeholder="Select employee" /></SelectTrigger>
                    <SelectContent>
                      {employees.map(e => (
                        <SelectItem key={e._id} value={e._id}>{e.name} ({e.employeeId})</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Diamond</Label>
                  <Select value={form.diamondId} onValueChange={(v) => setForm({ ...form, diamondId: v })}>
                    <SelectTrigger><SelectValue placeholder="Select diamond" /></SelectTrigger>
                    <SelectContent>
                      {diamonds
                        .filter(d => d.status !== 'Completed')
                        .map(d => (
                        <SelectItem key={d._id} value={d._id}>{d.diamondCode} ({d.caratWeight}ct)</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Work Type</Label>
                  <Select value={form.workType} onValueChange={(v) => {
                    let defaultRate = form.ratePerPiece;
                    if (v === 'Cutting') defaultRate = '10';
                    if (v === 'Polishing') defaultRate = '25';
                    if (v === 'Grading') defaultRate = '50';
                    setForm({ ...form, workType: v, ratePerPiece: defaultRate });
                  }}>
                    <SelectTrigger><SelectValue placeholder="Select work type" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Cutting">Cutting</SelectItem>
                      <SelectItem value="Polishing">Polishing</SelectItem>
                      <SelectItem value="Grading">Grading</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="weDate">Date</Label>
                  <Input id="weDate" type="date" value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })} required />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="weQty">Quantity</Label>
                  <Input id="weQty" type="number" min="1" placeholder="100" value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: e.target.value })} required />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="weRate">Rate (₹)</Label>
                  <Input id="weRate" type="number" min="0.01" step="0.01" placeholder="5" value={form.ratePerPiece}
                    onChange={(e) => setForm({ ...form, ratePerPiece: e.target.value })} required />
                </div>
              </div>
              {/* Salary Preview */}
              {salaryPreview > 0 && (
                <div className="flex items-center gap-3 p-3 rounded-lg bg-emerald-50 border border-emerald-200">
                  <IndianRupee className="h-5 w-5 text-emerald-600" />
                  <div>
                    <p className="text-xs text-emerald-600 font-medium">Salary Preview</p>
                    <p className="text-lg font-bold text-emerald-800">{formatCurrency(salaryPreview)}</p>
                    <p className="text-xs text-emerald-500">{form.quantity} × ₹{form.ratePerPiece} per piece</p>
                  </div>
                </div>
              )}
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={formLoading}>
                {formLoading ? 'Creating...' : 'Create Entry'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
