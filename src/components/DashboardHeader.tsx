'use client';

import { signOut } from 'next-auth/react';
import { LogOut, Leaf } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';

export default function DashboardHeader({ user }: { user: any }) {
  return (
    <header className="fixed top-0 w-full bg-white/70 dark:bg-slate-900/70 backdrop-blur-md z-50 shadow-sm border-b border-emerald-50 dark:border-emerald-900/30">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2 text-emerald-600 dark:text-emerald-400">
          <Leaf className="w-6 h-6" />
          <span className="font-medium text-lg hidden sm:block">Serenity</span>
        </div>
        
        <div className="flex items-center space-x-4 sm:space-x-6">
          <p className="text-slate-600 dark:text-slate-300 font-medium hidden sm:block">
            Welcome, <span className="text-emerald-700 dark:text-emerald-400">{user?.name || 'Friend'}</span>
          </p>
          <ThemeToggle />
          <button
            onClick={() => signOut({ callbackUrl: '/' })}
            className="flex items-center space-x-2 px-3 py-2 text-sm text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 dark:text-slate-400 dark:hover:text-emerald-400 dark:hover:bg-emerald-900/30 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:block">Log out</span>
          </button>
        </div>
      </div>

    </header>
  );
}
