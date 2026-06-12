'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { Plus, Search, Diamond as DiamondIcon, ChevronLeft, ChevronRight, Clock, Activity, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { diamondApi } from '@/lib/api';
import { Diamond, PaginationMeta } from '@/types';
import { Paginator } from '@/components/ui/paginator';
import { formatDate } from '@/lib/utils';
import { useDebounce } from '@/hooks/use-debounce';
import { toast } from 'sonner';


function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    'Pending':     'pending',
    'In Progress': 'in-progress',
    'Completed':   'completed',
  };
  const cls = map[status] || 'pending';
  return <span className={`status-badge ${cls}`}>{status}</span>;
}

export default function DiamondsPage() {
  const isMounted = React.useRef(true);
  useEffect(() => {
    isMounted.current = true;
    return () => { isMounted.current = false; };
  }, []);

  const [diamonds, setDiamonds] = useState<Diamond[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const debouncedSearch = useDebounce(search, 300);

  const [form, setForm] = useState({ diamondCode: '', caratWeight: '' });

  const fetchDiamonds = useCallback(async () => {
    setLoading(true);
    try {
      const res = await diamondApi.getAll({
        search: debouncedSearch,
        status: statusFilter === 'all' ? undefined : statusFilter,
        page,
        limit: 10,
      });
      if (isMounted.current) {
        setDiamonds(res.data.data);
        setPagination(res.data.pagination);
      }
    } catch {
      if (isMounted.current) {
        toast.error('Failed to fetch diamonds');
      }
    } finally {
      if (isMounted.current) {
        setLoading(false);
      }
    }
  }, [debouncedSearch, statusFilter, page]);

  useEffect(() => {
    if (search !== debouncedSearch) return;
    fetchDiamonds();
  }, [fetchDiamonds, search, debouncedSearch, statusFilter, page]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      await diamondApi.create({
        diamondCode: form.diamondCode,
        caratWeight: parseFloat(form.caratWeight),
      });
      toast.success('Diamond created successfully');
      setDialogOpen(false);
      setForm({ diamondCode: '', caratWeight: '' });
      fetchDiamonds();
    } catch (error: any) {
      const data = error.response?.data;
      if (data?.errors && data.errors.length > 0) {
        toast.error(data.errors[0].message);
      } else {
        toast.error(data?.message || 'Failed to create diamond');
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
            style={{ background: 'linear-gradient(135deg, #06b6d4, #3b82f6)', boxShadow: '0 4px 12px rgba(6,182,212,0.35)' }}
          >
            <DiamondIcon className="text-white" style={{ width: '18px', height: '18px' }} />
          </div>
          <div>
            <h2>Diamond Inventory</h2>
            <p>Track and manage diamond inventory</p>
          </div>
        </div>
        <Button onClick={() => setDialogOpen(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Diamond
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
          placeholder="Search by diamond code…"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="flex-1 h-8 text-sm border-0 shadow-none bg-transparent focus-visible:ring-0 px-0 text-slate-700 placeholder:text-slate-400"
        />

        <div className="h-5 w-px flex-shrink-0" style={{ background: '#e0e7ff' }} />
        <Select value={statusFilter} onValueChange={(v) => {
          setStatusFilter(v);
          setPage(1);
        }}>
          <SelectTrigger className="w-[152px] h-8 text-xs flex-shrink-0 border-0 shadow-none bg-transparent focus:ring-0 px-2">
            <SelectValue placeholder="All Statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="Pending"><div className="flex items-center"><Clock className="w-3.5 h-3.5 mr-2 text-yellow-500" /> Pending</div></SelectItem>
            <SelectItem value="In Progress"><div className="flex items-center"><Activity className="w-3.5 h-3.5 mr-2 text-blue-500" /> In Progress</div></SelectItem>
            <SelectItem value="Completed"><div className="flex items-center"><CheckCircle2 className="w-3.5 h-3.5 mr-2 text-green-500" /> Completed</div></SelectItem>
          </SelectContent>
        </Select>
        {pagination && (
          <span
            className="flex-shrink-0 text-xs font-semibold px-3 py-1 rounded-full"
            style={{ background: '#ecfeff', color: '#0e7490', border: '1px solid #a5f3fc' }}
          >
            {pagination.total} diamond{pagination.total !== 1 ? 's' : ''}
          </span>
        )}
      </div>


      <div className="erp-table-wrapper">
        <div className="overflow-x-auto">
          <table className="erp-table">
            <thead>
              <tr>
                <th style={{ width: '5%' }}>#</th>
                <th style={{ width: '25%' }}>Diamond Code</th>
                <th style={{ width: '20%' }}>Carat Weight</th>
                <th style={{ width: '25%' }}>Status</th>
                <th style={{ width: '25%' }}>Created Date</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    <td><Skeleton className="h-4 w-6" /></td>
                    <td><Skeleton className="h-4 w-20" /></td>
                    <td><Skeleton className="h-4 w-16" /></td>
                    <td><Skeleton className="h-4 w-24" /></td>
                    <td><Skeleton className="h-4 w-28" /></td>
                  </tr>
                ))
              ) : diamonds.length === 0 ? (
                <tr>
                  <td colSpan={5}>
                    <div className="erp-empty-state">
                      <DiamondIcon />
                      <p>No diamonds found</p>
                      <p className="sub-text">Try adjusting your search or add a new diamond</p>
                    </div>
                  </td>
                </tr>
              ) : (
                diamonds.map((d, idx) => (
                  <tr key={d._id}>
                    <td className="text-xs font-mono" style={{ color: '#a5b4fc' }}>{(page - 1) * 10 + idx + 1}</td>
                    <td>
                      <span className="code-chip">{d.diamondCode}</span>
                    </td>
                    <td>
                      <span className="font-semibold tabular-nums" style={{ color: '#1e40af' }}>
                        {d.caratWeight}
                      </span>
                      <span className="ml-1 text-xs" style={{ color: '#6366f1' }}>ct</span>
                    </td>
                    <td>
                      <StatusBadge status={d.status} />
                    </td>
                    <td className="text-slate-500 text-sm">{formatDate(d.createdAt)}</td>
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
            <DialogTitle>Add New Diamond</DialogTitle>
            <DialogDescription>Register a new diamond in the inventory</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreate}>
            <div className="grid gap-5 py-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="diaCode">Diamond Code</Label>
                  <Input id="diaCode" placeholder="DIA001" value={form.diamondCode}
                    onChange={(e) => setForm({ ...form, diamondCode: e.target.value })} required />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="diaCarat">Carat Weight</Label>
                  <Input id="diaCarat" type="number" step="0.01" min="0.01" placeholder="2.50" value={form.caratWeight}
                    onChange={(e) => setForm({ ...form, caratWeight: e.target.value })} required />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={formLoading}>
                {formLoading ? 'Creating...' : 'Create Diamond'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
