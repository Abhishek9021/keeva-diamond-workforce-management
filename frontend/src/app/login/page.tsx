'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Gem, Eye, EyeOff, ArrowRight, Diamond, ClipboardList, IndianRupee } from 'lucide-react';
import { useAuth } from '@/providers/auth-provider';
import { toast } from 'sonner';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      toast.error('Please enter both username and password');
      return;
    }
    setLoading(true);
    try {
      await login(username, password);
      toast.success('Welcome back!');
      router.push('/dashboard');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex relative"
    >

      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: 'url(/bg-dark.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />


      <div
        className="hidden lg:flex lg:w-[52%] flex-col justify-between p-12 relative overflow-hidden z-10"
      >
        <div
          className="absolute top-0 left-0 w-96 h-96 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%)',
            transform: 'translate(-30%, -30%)',
          }}
        />
        <div
          className="absolute bottom-0 right-0 w-80 h-80 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
            transform: 'translate(30%, 30%)',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M30 0L60 30L30 60L0 30z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl"
              style={{
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                boxShadow: '0 0 20px rgba(99,102,241,0.4)',
              }}
            >
              <Gem className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="text-white font-bold text-lg tracking-tight">Keeva</span>
              <p className="text-[10px] font-semibold tracking-[0.15em] uppercase" style={{ color: 'rgba(165,180,252,0.6)' }}>
                Diamond Operations
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex-1 flex flex-col justify-center py-12">
          <div className="mb-4">
            <span
              className="text-xs font-bold uppercase tracking-[0.15em] px-3 py-1.5 rounded-full"
              style={{ background: 'rgba(99,102,241,0.2)', color: '#a5b4fc', border: '1px solid rgba(99,102,241,0.3)' }}
            >
              Keeva · Diamond Operations
            </span>
          </div>
          <h2
            className="text-4xl font-extrabold leading-tight mb-4 tracking-tight"
            style={{
              background: 'linear-gradient(135deg, #ffffff 0%, #c7d2fe 60%, #a5b4fc 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Diamonds. Workers.<br />Salaries. One Place.
          </h2>
          <p className="text-sm leading-relaxed max-w-xs" style={{ color: 'rgba(148,163,184,0.85)' }}>
            Track diamond pipeline from Pending → In Progress → Completed, log daily work entries, and auto-calculate employee salaries.
          </p>

          <div className="mt-10 space-y-4">
            {[
              { icon: Diamond, label: 'Diamond Inventory', sub: 'Cutting · Polishing · Grading pipeline' },
              { icon: ClipboardList, label: 'Daily Work Entries', sub: 'Quantity × Rate = salary auto-computed' },
              { icon: IndianRupee, label: 'Employee Salary Report', sub: 'Per-employee earnings & work summary' },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex items-center gap-4">
                <div
                  className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg"
                  style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.25)' }}
                >
                  <Icon className="h-4 w-4" style={{ color: '#818cf8' }} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{label}</p>
                  <p className="text-xs" style={{ color: 'rgba(148,163,184,0.7)' }}>{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10">
          <p className="text-[11px]" style={{ color: 'rgba(100,116,139,0.7)' }}>
            © 2026 Keeva Diamond Manufacturing · All rights reserved        </p>
        </div>
      </div>


      <div className="flex flex-1 flex-col items-center justify-center p-6 lg:p-12 z-10 relative">
        <div className="lg:hidden flex flex-col items-center mb-8">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-xl mb-3"
            style={{
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              boxShadow: '0 8px 24px rgba(99,102,241,0.35)',
            }}
          >
            <Gem className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-xl font-bold text-white">Keeva Diamond Operations</h1>
        </div>

        <div className="w-full max-w-[400px]">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-white tracking-tight mb-1">
              Sign In
            </h1>
            <p className="text-sm" style={{ color: '#cbd5e1' }}>
              Access the Diamond Management &amp; Employee Tracking System
            </p>
          </div>

          <div
            className="rounded-2xl p-8 backdrop-blur-xl"
            style={{
              background: 'rgba(20, 20, 40, 0.4)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255,255,255,0.05)',
            }}
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="username"
                  className="text-sm font-semibold"
                  style={{ color: '#e2e8f0' }}
                >
                  Username
                </label>
                <div className="relative">
                  <input
                    id="username"
                    type="text"
                    placeholder="Enter your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    onFocus={() => setFocusedField('username')}
                    onBlur={() => setFocusedField(null)}
                    autoComplete="username"
                    className="w-full h-11 px-4 text-sm text-white rounded-xl outline-none transition-all duration-200 placeholder:text-slate-500"
                    style={{
                      background: focusedField === 'username' ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.04)',
                      border: focusedField === 'username'
                        ? '1px solid rgba(139,92,246,0.6)'
                        : '1px solid rgba(255,255,255,0.1)',
                      boxShadow: focusedField === 'username'
                        ? '0 0 0 3px rgba(139,92,246,0.15)'
                        : 'inset 0 2px 4px rgba(0,0,0,0.1)',
                    }}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="password"
                  className="text-sm font-semibold"
                  style={{ color: '#e2e8f0' }}
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setFocusedField('password')}
                    onBlur={() => setFocusedField(null)}
                    autoComplete="current-password"
                    className="w-full h-11 px-4 pr-11 text-sm text-white rounded-xl outline-none transition-all duration-200 placeholder:text-slate-500"
                    style={{
                      background: focusedField === 'password' ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.04)',
                      border: focusedField === 'password'
                        ? '1px solid rgba(139,92,246,0.6)'
                        : '1px solid rgba(255,255,255,0.1)',
                      boxShadow: focusedField === 'password'
                        ? '0 0 0 3px rgba(139,92,246,0.15)'
                        : 'inset 0 2px 4px rgba(0,0,0,0.1)',
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors duration-150"
                    style={{ color: '#64748b' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#a5b4fc')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#64748b')}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 transition-all duration-200 mt-1 disabled:opacity-60 disabled:cursor-not-allowed group"
                style={{
                  background: loading
                    ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
                    : 'linear-gradient(135deg, #4f46e5 0%, #6366f1 50%, #8b5cf6 100%)',
                  boxShadow: loading ? 'none' : '0 4px 14px rgba(99,102,241,0.4), inset 0 1px 0 rgba(255,255,255,0.15)',
                }}
                onMouseEnter={(e) => {
                  if (!loading) {
                    (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 6px 20px rgba(99,102,241,0.5), inset 0 1px 0 rgba(255,255,255,0.15)';
                    (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-1px)';
                  }
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 4px 14px rgba(99,102,241,0.4), inset 0 1px 0 rgba(255,255,255,0.15)';
                  (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
                }}
              >
                {loading ? (
                  <>
                    <div className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    <span>Signing in…</span>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </>
                )}
              </button>

              <div className="flex items-center gap-2 pt-1">
                <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.06)' }} />
                <p className="text-[11px] px-2" style={{ color: '#94a3b8' }}>
                  Default: <span className="font-mono font-semibold" style={{ color: '#a5b4fc' }}>admin</span>
                  {' / '}
                  <span className="font-mono font-semibold" style={{ color: '#a5b4fc' }}>admin123</span>
                </p>
                <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.06)' }} />
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
