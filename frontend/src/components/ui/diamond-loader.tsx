import React from 'react';
import { Gem } from 'lucide-react';

export function DiamondLoader({ text = "Loading data..." }: { text?: string }) {
  return (
    <div className="min-h-[400px] w-full flex flex-col items-center justify-center space-y-4">
      <div className="relative">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-blue-500 blur-xl opacity-20 animate-pulse rounded-full"></div>
        {/* Diamond Icon */}
        <div className="relative bg-white p-4 rounded-2xl shadow-xl border border-slate-100">
          <Gem className="h-10 w-10 text-blue-600 animate-bounce" style={{ animationDuration: '2s' }} />
        </div>
      </div>
      <p className="text-sm font-medium text-slate-500 animate-pulse">{text}</p>
    </div>
  );
}
