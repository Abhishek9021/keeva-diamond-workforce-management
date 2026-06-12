'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { LogOut, ChevronRight } from 'lucide-react';
import { useAuth } from '@/providers/auth-provider';

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  '/dashboard': { title: 'Dashboard', subtitle: 'Overview of your diamond operations' },
  '/employees': { title: 'Employee Management', subtitle: 'Manage workforce and employee records' },
  '/diamonds': { title: 'Diamond Inventory', subtitle: 'Track and manage diamond pipeline' },
  '/work-entries': { title: 'Work Entries', subtitle: 'Log and review processing activities' },
  '/salary': { title: 'Payroll & Salary', subtitle: 'Salary computation and reports' },
};

interface HeaderProps {
  sidebarCollapsed: boolean;
}

export function Header({ sidebarCollapsed }: HeaderProps) {
  const pathname = usePathname();
  const { username, logout } = useAuth();

  const getPageInfo = () => {
    for (const [path, info] of Object.entries(pageTitles)) {
      if (pathname === path || pathname.startsWith(path + '/')) {
        return info;
      }
    }
    return { title: 'Keeva Diamond Operations', subtitle: 'Diamond Management System' };
  };

  const getBreadcrumbs = () => {
    const segments = pathname.split('/').filter(Boolean);
    return segments.map((segment, index) => {
      const formatted = segment
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
      return { label: formatted, isLast: index === segments.length - 1 };
    });
  };

  const pageInfo = getPageInfo();
  const breadcrumbs = getBreadcrumbs();
  const userInitial = username ? username.charAt(0).toUpperCase() : 'U';

  return (
    <header
      className="sticky top-0 z-30 flex h-[52px] items-center justify-between px-5 transition-all duration-300"
      style={{
        marginLeft: sidebarCollapsed ? '64px' : '240px',
        background: 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(99,102,241,0.12)',
        boxShadow: '0 1px 0 rgba(99,102,241,0.06), 0 4px 16px rgba(99,102,241,0.04)',
      }}
    >
      {/* Left: Title + Breadcrumb */}
      <div className="flex items-center gap-3">
        <div className="flex flex-col">
          <h1 className="text-sm font-bold text-slate-900 leading-tight tracking-tight">
            {pageInfo.title}
          </h1>
          <nav className="flex items-center gap-1 text-[11px]" style={{ color: 'rgba(100,116,139,0.8)' }}>
            <span>Home</span>
            {breadcrumbs.map((crumb, i) => (
              <React.Fragment key={i}>
                <ChevronRight className="h-3 w-3 opacity-50 flex-shrink-0" />
                <span
                  className={crumb.isLast ? 'font-semibold' : ''}
                  style={crumb.isLast ? { color: '#6366f1' } : {}}
                >
                  {crumb.label}
                </span>
              </React.Fragment>
            ))}
          </nav>
        </div>
      </div>


      {/* Right: Actions */}
      <div className="flex items-center gap-1">
        {/* User avatar + name */}
        <div
          className="flex items-center gap-2 rounded-xl px-2.5 py-1.5 cursor-pointer transition-all duration-200 hover:bg-indigo-50"
        >
          <div
            className="flex h-7 w-7 items-center justify-center rounded-lg text-white text-[11px] font-bold flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              boxShadow: '0 2px 8px rgba(99,102,241,0.4)',
            }}
          >
            {userInitial}
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-xs font-semibold text-slate-800 capitalize">{username}</span>
            <span className="text-[10px]" style={{ color: '#6366f1' }}>Administrator</span>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={logout}
          title="Logout"
          className="flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-200 text-slate-400 hover:bg-red-50 hover:text-red-600"
        >
          <LogOut className="h-3.5 w-3.5" />
        </button>
      </div>
    </header>
  );
}
