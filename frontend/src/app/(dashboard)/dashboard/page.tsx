'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Users, Diamond, ClipboardList, IndianRupee, TrendingUp, BarChart3, PieChart, Activity, Trophy, ChevronRight, CheckCircle2, Clock, PlayCircle, Sparkles } from 'lucide-react';
import { DiamondLoader } from '@/components/ui/diamond-loader';
import { dashboardApi } from '@/lib/api';
import { DashboardStats, ChartData } from '@/types';
import { formatCurrency, getWorkTypeColor } from '@/lib/utils';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart as RechartsPie, Pie, Cell, Legend,
} from 'recharts';

const CHART_COLORS = ['#6366f1', '#8b5cf6', '#f59e0b', '#10b981', '#3b82f6', '#ec4899'];

const kpiConfig = [
  {
    title: 'Total Employees',
    key: 'totalEmployees' as const,
    icon: Users,
    link: '/employees',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    iconBg: 'rgba(255,255,255,0.2)',
    shadowColor: 'rgba(102, 126, 234, 0.4)',
    accentBar: '#a78bfa',
    badge: '👥',
  },
  {
    title: 'Total Diamonds',
    key: 'totalDiamonds' as const,
    icon: Diamond,
    link: '/diamonds',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
    iconBg: 'rgba(255,255,255,0.2)',
    shadowColor: 'rgba(6, 182, 212, 0.4)',
    accentBar: '#67e8f9',
    badge: '💎',
  },
  {
    title: 'Total Work Entries',
    key: 'totalWorkEntries' as const,
    icon: ClipboardList,
    link: '/work-entries',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
    iconBg: 'rgba(255,255,255,0.2)',
    shadowColor: 'rgba(245, 158, 11, 0.4)',
    accentBar: '#fcd34d',
    badge: '📋',
  },
  {
    title: 'Total Salary Paid',
    key: 'totalSalaryPaid' as const,
    icon: IndianRupee,
    link: '/salary',
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    iconBg: 'rgba(255,255,255,0.2)',
    shadowColor: 'rgba(16, 185, 129, 0.4)',
    accentBar: '#6ee7b7',
    badge: '₹',
    isCurrency: true,
  },
];

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [chartData, setChartData] = useState<ChartData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      try {
        const res = await dashboardApi.getAggregatedStats();
        const data = res.data.data;
        if (isMounted) {
          setStats({
            totalEmployees: data.totalEmployees,
            totalDiamonds: data.totalDiamonds,
            totalWorkEntries: data.totalWorkEntries,
            totalSalaryPaid: data.totalSalaryPaid,
          });
          setChartData(data.charts);
        }
      } catch (error) {
        if (isMounted) console.error('Failed to fetch dashboard data:', error);
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    fetchData();
    return () => { isMounted = false; };
  }, []);

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const monthlySalaryData = chartData?.monthlySalary?.map((item) => ({
    name: `${monthNames[item._id.month - 1]} ${item._id.year}`,
    salary: item.totalSalary,
  })) ?? [];

  const workTypeData = chartData?.workTypeDistribution?.map((item) => ({
    name: item._id,
    value: item.count,
  })) ?? [];

  const getDiamondStatusCount = (status: string) => {
    return chartData?.diamondStatusDistribution?.find(d => d._id === status)?.count || 0;
  };

  const pendingCount = getDiamondStatusCount('Pending');
  const inProgressCount = getDiamondStatusCount('In Progress');
  const completedCount = getDiamondStatusCount('Completed');

  if (loading) {
    return <DiamondLoader text="Loading dashboard analytics..." />;
  }

  const getStatValue = (kpi: typeof kpiConfig[0]) => {
    const raw = stats?.[kpi.key] ?? 0;
    if (kpi.isCurrency) return formatCurrency(raw as number);
    return (raw as number).toLocaleString();
  };

  return (
    <div className="space-y-4">
      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiConfig.map((kpi, i) => (
          <Link href={kpi.link} key={i}>
            <div
              className="rounded-2xl p-5 cursor-pointer group transition-all duration-300 hover:-translate-y-1.5 relative overflow-hidden"
              style={{
                background: kpi.gradient,
                boxShadow: `0 4px 20px ${kpi.shadowColor}, 0 1px 3px rgba(0,0,0,0.1)`,
              }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 60%)',
                }}
              />
              <div
                className="absolute -right-4 -top-4 h-20 w-20 rounded-full pointer-events-none"
                style={{ background: 'rgba(255,255,255,0.08)' }}
              />
              <div
                className="absolute -right-2 -bottom-6 h-28 w-28 rounded-full pointer-events-none"
                style={{ background: 'rgba(255,255,255,0.05)' }}
              />

              <div className="relative z-10 flex items-start justify-between">
                <div className="flex flex-col gap-1 min-w-0">
                  <p className="text-[11px] font-semibold text-white/70 uppercase tracking-wider">{kpi.title}</p>
                  <p className="text-2xl font-extrabold text-white tabular-nums leading-tight mt-0.5">
                    {getStatValue(kpi)}
                  </p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="h-3 w-3 text-white/80" />
                    <span className="text-[10px] text-white/80 font-medium">Active & Running</span>
                  </div>
                </div>
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl flex-shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                  style={{ background: kpi.iconBg, backdropFilter: 'blur(4px)' }}
                >
                  <kpi.icon className="h-5 w-5 text-white" />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Manufacturing Workflow & Employee Productivity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Diamond Workflow Panel */}
        <div className="erp-panel">
          <div className="erp-panel-header">
            <h3>
              <Activity className="h-4 w-4" style={{ color: '#6366f1' }} />
              Diamond Manufacturing Workflow
            </h3>
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full" style={{ background: '#eef2ff', color: '#6366f1' }}>
              Live Pipeline
            </span>
          </div>
          <div className="p-6">
            <p className="text-xs text-slate-500 mb-6">Current state of diamond inventory through the pipeline</p>
            <div className="flex items-center justify-between relative">
              {/* Connecting Line */}
              <div
                className="absolute left-[12%] right-[12%] top-[26px] h-0.5 -z-10"
                style={{ background: 'linear-gradient(90deg, #fcd34d, #93c5fd, #6ee7b7)' }}
              />

              {/* Pending Stage */}
              <div className="flex flex-col items-center gap-2">
                <div
                  className="h-14 w-14 rounded-2xl flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, #fef3c7, #fde68a)',
                    border: '2px solid #fcd34d',
                    boxShadow: '0 4px 12px rgba(245,158,11,0.25)',
                  }}
                >
                  <Clock className="h-6 w-6" style={{ color: '#d97706' }} />
                </div>
                <div className="text-center">
                  <p className="text-2xl font-extrabold tabular-nums" style={{ color: '#92400e' }}>{pendingCount}</p>
                  <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: '#d97706' }}>Pending</p>
                </div>
              </div>

              <ChevronRight className="h-5 w-5 text-slate-300" />

              {/* In Progress Stage */}
              <div className="flex flex-col items-center gap-2">
                <div
                  className="h-14 w-14 rounded-2xl flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, #dbeafe, #bfdbfe)',
                    border: '2px solid #93c5fd',
                    boxShadow: '0 4px 12px rgba(59,130,246,0.25)',
                  }}
                >
                  <PlayCircle className="h-6 w-6" style={{ color: '#2563eb' }} />
                </div>
                <div className="text-center">
                  <p className="text-2xl font-extrabold tabular-nums" style={{ color: '#1e40af' }}>{inProgressCount}</p>
                  <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: '#3b82f6' }}>In Progress</p>
                </div>
              </div>

              <ChevronRight className="h-5 w-5 text-slate-300" />

              <div className="flex flex-col items-center gap-2">
                <div
                  className="h-14 w-14 rounded-2xl flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, #d1fae5, #a7f3d0)',
                    border: '2px solid #6ee7b7',
                    boxShadow: '0 4px 12px rgba(16,185,129,0.25)',
                  }}
                >
                  <CheckCircle2 className="h-6 w-6" style={{ color: '#059669' }} />
                </div>
                <div className="text-center">
                  <p className="text-2xl font-extrabold tabular-nums" style={{ color: '#065f46' }}>{completedCount}</p>
                  <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: '#10b981' }}>Completed</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="erp-panel">
          <div className="erp-panel-header">
            <h3>
              <Trophy className="h-4 w-4" style={{ color: '#f59e0b' }} />
              Top Performing Employees
            </h3>
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full" style={{ background: '#fef3c7', color: '#d97706' }}>
              Ranked by salary
            </span>
          </div>
          {chartData?.topEmployees && chartData.topEmployees.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="erp-table">
                <thead>
                  <tr>
                    <th style={{ width: '48px' }}>Rank</th>
                    <th>Employee</th>
                    <th style={{ textAlign: 'right' }}>Entries</th>
                    <th style={{ textAlign: 'right' }}>Items</th>
                    <th style={{ textAlign: 'right' }}>Total Salary</th>
                  </tr>
                </thead>
                <tbody>
                  {chartData.topEmployees.map((emp, idx) => {
                    const rankStyles = [
                      { bg: 'linear-gradient(135deg, #fef3c7, #fde68a)', color: '#92400e', border: '#fcd34d', label: '🥇' },
                      { bg: 'linear-gradient(135deg, #f1f5f9, #e2e8f0)', color: '#334155', border: '#cbd5e1', label: '🥈' },
                      { bg: 'linear-gradient(135deg, #fed7aa, #fdba74)', color: '#9a3412', border: '#fb923c', label: '🥉' },
                    ];
                    const rankStyle = rankStyles[idx] || { bg: '#f8faff', color: '#6366f1', border: '#e0e7ff', label: `${idx + 1}` };
                    return (
                      <tr key={emp._id}>
                        <td className="text-center">
                          <span
                            className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold"
                            style={{
                              background: rankStyle.bg,
                              color: rankStyle.color,
                              border: `1px solid ${rankStyle.border}`,
                            }}
                          >
                            {idx < 3 ? rankStyle.label : idx + 1}
                          </span>
                        </td>
                        <td className="font-semibold text-slate-900">{emp.employeeName}</td>
                        <td className="text-right tabular-nums text-slate-600">{emp.totalEntries}</td>
                        <td className="text-right tabular-nums text-slate-600">{emp.quantityProcessed}</td>
                        <td className="text-right font-bold tabular-nums" style={{ color: '#059669' }}>
                          {formatCurrency(emp.totalSalary)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="erp-empty-state">
              <Trophy />
              <p>No employee data available yet</p>
            </div>
          )}
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Work Type Analytics (Donut) */}
        <div className="erp-panel">
          <div className="erp-panel-header">
            <h3>
              <PieChart className="h-4 w-4" style={{ color: '#8b5cf6' }} />
              Work Type Analytics
            </h3>
          </div>
          <div className="p-4">
            {workTypeData.length > 0 ? (
              <ResponsiveContainer width="100%" height={260}>
                <RechartsPie>
                  <Pie
                    data={workTypeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={68}
                    outerRadius={100}
                    paddingAngle={4}
                    dataKey="value"
                    strokeWidth={2}
                    stroke="#fff"
                  >
                    {workTypeData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(255,255,255,0.95)',
                      border: '1px solid #e0e7ff',
                      borderRadius: '10px',
                      fontSize: '12px',
                      boxShadow: '0 8px 24px rgba(99,102,241,0.12)',
                    }}
                  />
                  <Legend
                    wrapperStyle={{ fontSize: '12px', color: '#64748b' }}
                    iconType="circle"
                    iconSize={8}
                  />
                </RechartsPie>
              </ResponsiveContainer>
            ) : (
              <div className="erp-empty-state" style={{ height: 260 }}>
                <PieChart />
                <p>No work types recorded yet</p>
                <p className="sub-text">Create work entries to generate analytics</p>
              </div>
            )}
          </div>
        </div>

        {/* Monthly Salary Chart */}
        <div className="erp-panel">
          <div className="erp-panel-header">
            <h3>
              <BarChart3 className="h-4 w-4" style={{ color: '#6366f1' }} />
              Monthly Salary Distribution
            </h3>
          </div>
          <div className="p-4">
            {monthlySalaryData.length > 0 ? (
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={monthlySalaryData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f4ff" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    cursor={{ fill: 'rgba(99,102,241,0.05)', radius: 4 }}
                    contentStyle={{
                      backgroundColor: 'rgba(255,255,255,0.95)',
                      border: '1px solid #e0e7ff',
                      borderRadius: '10px',
                      fontSize: '12px',
                      boxShadow: '0 8px 24px rgba(99,102,241,0.12)',
                    }}
                    formatter={(value: any) => [formatCurrency(Number(value) || 0), 'Salary Paid']}
                  />
                  <Bar
                    dataKey="salary"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={50}
                    fill="url(#salaryGradient)"
                  />
                  <defs>
                    <linearGradient id="salaryGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6366f1" stopOpacity={1} />
                      <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.8} />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="erp-empty-state" style={{ height: 260 }}>
                <BarChart3 />
                <p>No salary data available yet</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="erp-panel">
        <div className="erp-panel-header">
          <h3>
            <Sparkles className="h-4 w-4" style={{ color: '#f59e0b' }} />
            Recent Operations Activity
          </h3>
          <Link
            href="/work-entries"
            className="text-xs font-semibold px-3 py-1 rounded-lg transition-all duration-200 hover:-translate-y-0.5"
            style={{
              background: 'linear-gradient(135deg, #eef2ff, #e0e7ff)',
              color: '#6366f1',
              border: '1px solid #c7d2fe',
            }}
          >
            View all →
          </Link>
        </div>
        {chartData?.recentActivity && chartData.recentActivity.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="erp-table">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Action</th>
                  <th>Diamond</th>
                  <th style={{ textAlign: 'right' }}>Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {chartData.recentActivity.map((entry) => (
                  <tr key={entry._id}>
                    <td className="font-semibold text-slate-900">{entry.employeeId?.name || 'Unknown'}</td>
                    <td>
                      <span className="text-slate-500 text-xs">completed</span>
                      <span className={`ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getWorkTypeColor(entry.workType)}`}>
                        {entry.workType}
                      </span>
                    </td>
                    <td>
                      <span className="code-chip">{entry.diamondId?.diamondCode || 'Unknown'}</span>
                    </td>
                    <td className="text-right text-slate-500 text-xs tabular-nums">
                      {new Date(entry.date).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="erp-empty-state">
            <ClipboardList />
            <p>No activity recorded</p>
          </div>
        )}
      </div>
    </div>
  );
}
