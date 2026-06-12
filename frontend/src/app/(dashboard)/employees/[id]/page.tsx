'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Users, ClipboardList, IndianRupee, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DiamondLoader } from '@/components/ui/diamond-loader';
import { employeeApi, salaryApi, workEntryApi } from '@/lib/api';
import { Employee, WorkEntry, SalaryReport } from '@/types';
import { formatDate, formatCurrency, getWorkTypeColor } from '@/lib/utils';

export default function EmployeeDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [salary, setSalary] = useState<SalaryReport | null>(null);
  const [workEntries, setWorkEntries] = useState<WorkEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const empRes = await employeeApi.getById(params.id as string);
        setEmployee(empRes.data.data);

        const [salRes, weRes] = await Promise.all([
          salaryApi.getByEmployee(empRes.data.data.employeeId),
          workEntryApi.getAll({ employeeId: params.id as string, limit: 20 }),
        ]);
        setSalary(salRes.data.data);
        setWorkEntries(weRes.data.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [params.id]);

  if (loading) {
    return <DiamondLoader text="Fetching employee details..." />;
  }

  if (!employee) {
    return <div className="text-center py-16 text-slate-500">Employee not found</div>;
  }

  return (
    <div className="space-y-4">
      {/* Back button */}
      <Button variant="ghost" onClick={() => router.back()} className="gap-2 text-xs h-8 text-slate-600 hover:text-slate-900">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Employees
      </Button>

      {/* Employee Info Panel + Salary Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <div className="erp-panel lg:col-span-2">
          <div className="erp-panel-header">
            <h3>
              <Users className="h-4 w-4 text-slate-500" />
              Employee Profile
            </h3>
          </div>
          <div className="p-5">
            <div className="flex items-center gap-4 mb-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white font-bold text-lg">
                {employee.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">{employee.name}</h2>
                <span className="inline-flex items-center px-2 py-0.5 rounded bg-slate-100 text-xs font-mono text-slate-700 border border-slate-200 mt-0.5">
                  {employee.employeeId}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="border border-slate-200 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <Users className="h-3.5 w-3.5 text-slate-400" />
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Department</p>
                </div>
                <p className="text-sm font-semibold text-slate-900">{employee.department}</p>
              </div>
              <div className="border border-slate-200 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Joining Date</p>
                </div>
                <p className="text-sm font-semibold text-slate-900">{formatDate(employee.joiningDate)}</p>
              </div>
              <div className="border border-slate-200 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <ClipboardList className="h-3.5 w-3.5 text-slate-400" />
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Work Entries</p>
                </div>
                <p className="text-sm font-semibold text-slate-900">{salary?.totalEntries ?? 0}</p>
              </div>
              <div className="border border-slate-200 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <ClipboardList className="h-3.5 w-3.5 text-slate-400" />
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Total Quantity</p>
                </div>
                <p className="text-sm font-semibold text-slate-900">{salary?.totalQuantity?.toLocaleString() ?? 0}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Salary Highlight Card */}
        <div className="erp-panel">
          <div className="flex flex-col items-center justify-center h-full p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 border border-emerald-100 mb-3">
              <IndianRupee className="h-6 w-6 text-emerald-600" />
            </div>
            <p className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">Total Salary Earned</p>
            <p className="text-3xl font-bold text-slate-900 mt-1 tabular-nums">
              {formatCurrency(salary?.totalSalary ?? 0)}
            </p>
          </div>
        </div>
      </div>

      <div className="erp-panel">
        <div className="erp-panel-header">
          <h3>
            <ClipboardList className="h-4 w-4 text-slate-500" />
            Recent Work Entries
          </h3>
          <span className="text-xs text-slate-400">{workEntries.length} entries</span>
        </div>
        <div className="overflow-x-auto">
          <table className="erp-table">
            <thead>
              <tr>
                <th style={{ width: '40px' }}>#</th>
                <th>Diamond</th>
                <th>Work Type</th>
                <th style={{ textAlign: 'right' }}>Quantity</th>
                <th style={{ textAlign: 'right' }}>Rate</th>
                <th style={{ textAlign: 'right' }}>Salary</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {workEntries.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    <div className="erp-empty-state">
                      <ClipboardList />
                      <p>No work entries yet</p>
                    </div>
                  </td>
                </tr>
              ) : workEntries.map((we, idx) => (
                <tr key={we._id}>
                  <td className="text-xs text-slate-400 font-mono">{idx + 1}</td>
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
      </div>
    </div>
  );
}
