'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  ShieldCheck,
  Activity,
  ChevronRight,
  LogOut,
  Home,
} from 'lucide-react';

const adminLinks = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/cases', label: 'Case Manager', icon: ShieldCheck, exact: false },
  { href: '/admin/impact', label: 'Impact & Logs', icon: Activity, exact: false },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  const isActive = (href: string, exact: boolean) => {
    if (exact) return pathname === href;
    return pathname.startsWith(href);
  };

  return (
    <aside className="w-64 shrink-0 bg-[oklch(0.22_0.06_248)] min-h-screen flex flex-col shadow-xl">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-[oklch(0.30_0.07_248)]">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[oklch(0.45_0.20_22)] shadow-md">
            <span className="text-white font-black text-xs">HB</span>
          </div>
          <div>
            <span className="block text-white font-black text-base leading-tight">HomeBridge</span>
            <span className="block text-[oklch(0.65_0.04_240)] text-[10px] font-medium">Admin Portal</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <div className="px-3 mb-3">
          <span className="text-[10px] text-[oklch(0.55_0.04_240)] font-bold uppercase tracking-widest">
            Operations
          </span>
        </div>

        {adminLinks.map((link) => {
          const Icon = link.icon;
          const active = isActive(link.href, link.exact);

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 group ${
                active
                  ? 'bg-[oklch(0.45_0.20_22)] text-white shadow-md'
                  : 'text-[oklch(0.75_0.04_240)] hover:bg-[oklch(0.30_0.07_248)] hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="flex-1">{link.label}</span>
              {active && <ChevronRight className="w-3.5 h-3.5 opacity-70" />}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="px-3 py-4 border-t border-[oklch(0.30_0.07_248)] space-y-1">
        <Link
          href="/"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold text-[oklch(0.75_0.04_240)] hover:bg-[oklch(0.30_0.07_248)] hover:text-white transition-all duration-200"
        >
          <Home className="w-4 h-4 shrink-0" />
          Back to Website
        </Link>
        <button
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold text-[oklch(0.75_0.04_240)] hover:bg-[oklch(0.30_0.07_248)] hover:text-white transition-all duration-200"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
