import React from 'react';
import AdminSidebar from '@/components/AdminSidebar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        {/* Admin Top Bar */}
        <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between shadow-sm">
          <div>
            <h2 className="text-sm font-black text-[oklch(0.15_0.06_248)] uppercase tracking-wider">HomeBridge Admin</h2>
            <p className="text-[11px] text-[oklch(0.55_0.03_240)]">Humanitarian Coordination Portal</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 rounded-full px-3 py-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-emerald-700 text-[10px] font-bold uppercase tracking-widest">System Live</span>
            </div>
            <div className="h-7 w-7 rounded-full bg-[oklch(0.35_0.14_248)] flex items-center justify-center">
              <span className="text-white text-[10px] font-black">CM</span>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
