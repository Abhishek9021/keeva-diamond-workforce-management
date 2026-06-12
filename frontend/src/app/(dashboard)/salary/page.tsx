'use client';

import React, { useEffect, useState } from 'react';
import { IndianRupee, Download, Search, Users, ChevronDown, ChevronUp, Layers, FileSpreadsheet, Scissors, Sparkles, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DiamondLoader } from '@/components/ui/diamond-loader';
import { Skeleton } from '@/components/ui/skeleton';
import { salaryApi } from '@/lib/api';
import { SalaryReport } from '@/types';
import { formatCurrency, exportToCSV } from '@/lib/utils';
import { useDebounce } from '@/hooks/use-debounce';
import { toast } from 'sonner';

export default function SalaryPage() {
  const [salaries, setSalaries] = useState<SalaryReport[]>([]);
  const [filtered, setFiltered] = useState<SalaryReport[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    let isMounted = true;
    const fetchSalaries = async () => {
      try {
        const res = await salaryApi.getAll();
        if (isMounted) {
          setSalaries(res.data.data);
          setFiltered(res.data.data);
        }
      } catch {
        if (isMounted) toast.error('Failed to fetch salary data');
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    fetchSalaries();
    return () => { isMounted = false; };
  }, []);

  useEffect(() => {
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      setFiltered(salaries.filter(s =>
        s.employeeName.toLowerCase().includes(q) ||
        s.employeeId.toLowerCase().includes(q)
      ));
    } else {
      setFiltered(salaries);
    }
  }, [debouncedSearch, salaries]);

  const toggleRow = (employeeId: string) => {
    const next = new Set(expandedRows);
    if (next.has(employeeId)) next.delete(employeeId);
    else next.add(employeeId);
    setExpandedRows(next);
  };

  const totalSalary = filtered.reduce((sum, s) => sum + s.totalSalary, 0);
  const totalEntries = filtered.reduce((sum, s) => sum + s.totalEntries, 0);
  const totalQuantity = filtered.reduce((sum, s) => sum + (s.totalQuantity || 0), 0);

  const handleExportCSV = () => {
    exportToCSV(
      filtered.map(s => ({
        'Employee ID': s.employeeId,
        'Employee Name': s.employeeName,
        'Total Entries': s.totalEntries,
        'Total Quantity': s.totalQuantity || 0,
        'Cutting Salary (₹)': s.breakdown?.Cutting || 0,
        'Polishing Salary (₹)': s.breakdown?.Polishing || 0,
        'Grading Salary (₹)': s.breakdown?.Grading || 0,
        'Total Salary (₹)': s.totalSalary,
      })),
      'keeva-salary-report'
    );
    toast.success('CSV exported successfully');
  };

  if (loading) {
    return <DiamondLoader text="Crunching payroll numbers..." />;
  }

  return (
    <div className="space-y-4">
      <div className="erp-page-toolbar">
        <div>
          <h2>Payroll & Salary Report</h2>
          <p>Detailed breakdown of employee earnings by work type</p>
        </div>
        <Button variant="outline" onClick={handleExportCSV} className="gap-2 h-9 text-xs shadow-none border-slate-300">
          <FileSpreadsheet className="h-3.5 w-3.5" />
          Export CSV
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="erp-kpi-card">
          <div className="kpi-border-accent bg-blue-500" />
          <div className="pl-3">
            <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Employees</p>
            <p className="text-xl font-bold text-slate-900 mt-0.5">{filtered.length}</p>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <Users className="h-4 w-4" />
          </div>
        </div>
        <div className="erp-kpi-card">
          <div className="kpi-border-accent bg-emerald-500" />
          <div className="pl-3">
            <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Total Payroll</p>
            <p className="text-xl font-bold text-slate-900 mt-0.5">{formatCurrency(totalSalary)}</p>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
            <IndianRupee className="h-4 w-4" />
          </div>
        </div>
        <div className="erp-kpi-card">
          <div className="kpi-border-accent bg-amber-500" />
          <div className="pl-3">
            <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Total Quantity</p>
            <p className="text-xl font-bold text-slate-900 mt-0.5">{totalQuantity.toLocaleString()}</p>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
            <Layers className="h-4 w-4" />
          </div>
        </div>
        <div className="erp-kpi-card">
          <div className="kpi-border-accent bg-violet-500" />
          <div className="pl-3">
            <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Total Entries</p>
            <p className="text-xl font-bold text-slate-900 mt-0.5">{totalEntries}</p>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
            <Layers className="h-4 w-4" />
          </div>
        </div>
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
          placeholder="Search by employee name or ID…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 h-8 text-sm border-0 shadow-none bg-transparent focus-visible:ring-0 px-0 placeholder:text-slate-400"
        />
        <span className="flex-shrink-0 text-xs font-semibold px-3 py-1 rounded-full" style={{ background: '#eef2ff', color: '#6366f1', border: '1px solid #e0e7ff' }}>
          {filtered.length} of {salaries.length} employees
        </span>
      </div>

      <div className="erp-table-wrapper">
        <div className="overflow-x-auto">
          <table className="erp-table">
            <thead>
              <tr>
                <th style={{ width: '40px' }}></th>
                <th style={{ width: '40px' }}>#</th>
                <th>Employee ID</th>
                <th>Employee Name</th>
                <th style={{ textAlign: 'right' }}>Total Entries</th>
                <th style={{ textAlign: 'right' }}>Quantity</th>
                <th style={{ textAlign: 'right' }}>Total Salary</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    <div className="erp-empty-state">
                      <IndianRupee />
                      <p>No salary data found</p>
                    </div>
                  </td>
                </tr>
              ) : filtered.map((s, idx) => {
                const isExpanded = expandedRows.has(s.employeeId);
                return (
                  <React.Fragment key={s.employeeId}>
                    <tr
                      className={`cursor-pointer ${isExpanded ? '!bg-blue-50/60' : ''}`}
                      onClick={() => toggleRow(s.employeeId)}
                    >
                      <td className="text-center">
                        {isExpanded
                          ? <ChevronUp className="h-3.5 w-3.5 text-slate-400 inline" />
                          : <ChevronDown className="h-3.5 w-3.5 text-slate-400 inline" />
                        }
                      </td>
                      <td className="text-xs text-slate-400 font-mono">{idx + 1}</td>
                      <td>
                        <span className="inline-flex items-center px-2 py-0.5 rounded bg-slate-100 text-xs font-mono text-slate-700 border border-slate-200">
                          {s.employeeId}
                        </span>
                      </td>
                      <td className="font-semibold text-slate-900">{s.employeeName}</td>
                      <td className="text-right tabular-nums">{s.totalEntries}</td>
                      <td className="text-right font-medium tabular-nums">{s.totalQuantity?.toLocaleString() || 0}</td>
                      <td className="text-right">
                        <span className="font-bold text-emerald-700 tabular-nums">{formatCurrency(s.totalSalary)}</span>
                      </td>
                    </tr>

                    {isExpanded && (
                      <tr className="!bg-slate-50">
                        <td colSpan={7} className="!py-3">
                          <div className="ml-16 mr-4">
                            <table className="w-full border border-slate-200 rounded overflow-hidden">
                              <thead>
                                <tr className="bg-slate-100">
                                  <th className="text-left text-[10px] font-semibold text-slate-500 uppercase px-3 py-2 border-r border-slate-200" style={{ width: '50%' }}>Work Type</th>
                                  <th className="text-right text-[10px] font-semibold text-slate-500 uppercase px-3 py-2" style={{ textAlign: 'right', width: '50%' }}>Salary Amount</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr className="border-b border-slate-100">
                                  <td className="px-3 py-2 text-xs text-slate-600 border-r border-slate-100"><Scissors className="w-3.5 h-3.5 inline mr-1" /> Cutting</td>
                                  <td className="px-3 py-2 text-xs text-right font-medium tabular-nums">{formatCurrency(s.breakdown?.Cutting || 0)}</td>
                                </tr>
                                <tr className="border-b border-slate-100">
                                  <td className="px-3 py-2 text-xs text-slate-600 border-r border-slate-100"><Sparkles className="w-3.5 h-3.5 inline mr-1" /> Polishing</td>
                                  <td className="px-3 py-2 text-xs text-right font-medium tabular-nums">{formatCurrency(s.breakdown?.Polishing || 0)}</td>
                                </tr>
                                <tr>
                                  <td className="px-3 py-2 text-xs text-slate-600 border-r border-slate-100"><Star className="w-3.5 h-3.5 inline mr-1" /> Grading</td>
                                  <td className="px-3 py-2 text-xs text-right font-medium tabular-nums">{formatCurrency(s.breakdown?.Grading || 0)}</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
            {filtered.length > 0 && (
              <tfoot>
                <tr>
                  <td colSpan={4}>Grand Total</td>
                  <td>{totalEntries}</td>
                  <td>{totalQuantity.toLocaleString()}</td>
                  <td>{formatCurrency(totalSalary)}</td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>

    </div>
  );
}
