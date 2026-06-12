'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  Diamond,
  ClipboardList,
  IndianRupee,
  ChevronLeft,
  ChevronRight,
  Gem,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', color: 'text-blue-400' },
  { href: '/employees', icon: Users, label: 'Employees', color: 'text-violet-400' },
  { href: '/diamonds', icon: Diamond, label: 'Diamonds', color: 'text-cyan-400' },
  { href: '/work-entries', icon: ClipboardList, label: 'Work Entries', color: 'text-amber-400' },
  { href: '/salary', icon: IndianRupee, label: 'Salary Report', color: 'text-emerald-400' },
];

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 h-screen flex flex-col transition-all duration-300 ease-in-out',
        collapsed ? 'w-[64px]' : 'w-[240px]'
      )}
      style={{
        background: 'linear-gradient(175deg, #0f0c29 0%, #1a1744 40%, #16213e 75%, #0d1b2a 100%)',
        borderRight: '1px solid rgba(99,102,241,0.15)',
        boxShadow: '4px 0 24px rgba(99,102,241,0.08)',
      }}
    >
      {/* Logo */}
      <div
        className="flex h-[52px] items-center border-b px-3 flex-shrink-0"
        style={{ borderColor: 'rgba(99,102,241,0.2)' }}
      >
        <Link href="/dashboard" className="flex items-center gap-2.5 min-w-0">
          <div
            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl"
            style={{
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              boxShadow: '0 0 16px rgba(99,102,241,0.5), inset 0 1px 0 rgba(255,255,255,0.2)',
            }}
          >
            <Gem className="h-4.5 w-4.5 text-white" style={{ width: '18px', height: '18px' }} />
          </div>
          {!collapsed && (
            <div className="flex flex-col min-w-0">
              <span
                className="text-sm font-bold tracking-tight leading-tight"
                style={{
                  background: 'linear-gradient(90deg, #fff 0%, #c7d2fe 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Keeva
              </span>
              <span className="text-[9px] font-semibold tracking-[0.15em] uppercase leading-tight" style={{ color: 'rgba(165,180,252,0.6)' }}>
                Diamond Operations
              </span>
            </div>
          )}
        </Link>
      </div>


      {collapsed && <div className="pt-3 flex-shrink-0" />}

      {/* Navigation */}
      <nav className="flex-1 px-2 py-1 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all duration-200 relative overflow-hidden',
                collapsed && 'justify-center px-2'
              )}
              style={
                isActive
                  ? {
                    background: 'linear-gradient(90deg, rgba(99,102,241,0.25) 0%, rgba(99,102,241,0.1) 100%)',
                    color: '#fff',
                    boxShadow: 'inset 3px 0 0 #6366f1, 0 0 16px rgba(99,102,241,0.15)',
                  }
                  : {
                    color: 'rgba(148,163,184,0.9)',
                  }
              }
              title={collapsed ? item.label : undefined}
            >
              {/* Active glow overlay */}
              {isActive && (
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'radial-gradient(ellipse at left center, rgba(99,102,241,0.15) 0%, transparent 70%)',
                  }}
                />
              )}
              <item.icon
                className={cn(
                  'flex-shrink-0 transition-all duration-200',
                  isActive ? item.color : 'text-slate-500 group-hover:text-slate-300'
                )}
                style={{ width: '17px', height: '17px' }}
              />
              {!collapsed && (
                <span className={cn('truncate', isActive ? 'text-white font-semibold' : 'group-hover:text-slate-200')}>
                  {item.label}
                </span>
              )}
              {isActive && !collapsed && (
                <div
                  className="ml-auto w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: '#6366f1', boxShadow: '0 0 6px #6366f1' }}
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom: version + collapse */}
      <div
        className="flex-shrink-0 border-t p-2"
        style={{ borderColor: 'rgba(99,102,241,0.15)' }}
      >
        {!collapsed && (
          <div className="px-2 pb-2">
            <p className="text-[10px]" style={{ color: 'rgba(100,116,139,0.7)' }}>v1.0 · Keeva Diamond Ops</p>
          </div>
        )}
        <button
          onClick={onToggle}
          className="flex w-full items-center justify-center gap-1.5 rounded-xl py-2 transition-all duration-200"
          style={{ color: 'rgba(148,163,184,0.7)' }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = 'rgba(99,102,241,0.15)';
            (e.currentTarget as HTMLButtonElement).style.color = '#a5b4fc';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
            (e.currentTarget as HTMLButtonElement).style.color = 'rgba(148,163,184,0.7)';
          }}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          {!collapsed && <span className="text-xs font-medium">Collapse</span>}
        </button>
      </div>
    </aside>
  );
}
