'use client';

import React from 'react';
import Link from 'next/link';
import { useSupabaseDb } from '@/hooks/useSupabaseDb';
import {
  Users, Heart, Utensils, ClipboardList,
  ArrowRight, TrendingUp, ShieldCheck, Clock,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function AdminDashboard() {
  const { cases, metrics, donations } = useSupabaseDb();

  const pendingCases = cases.filter((c) => c.status === 'Pending').length;
  const verifiedCases = cases.filter((c) => c.status === 'Verified').length;
  const sponsoredCases = cases.filter((c) => c.status === 'Sponsored').length;
  const completedCases = cases.filter((c) => c.status === 'Completed').length;

  const highPriority = cases.filter((c) => c.aiPriority === 'High' && c.status === 'Pending');

  const statCards = [
    { label: 'Total Returned', value: metrics.totalReturned, icon: Users, accent: 'border-l-4 border-l-[oklch(0.35_0.14_248)]', iconColor: 'text-[oklch(0.35_0.14_248)]', bg: 'bg-[oklch(0.35_0.14_248)]/5' },
    { label: 'Meals Provided', value: metrics.totalMeals, icon: Utensils, accent: 'border-l-4 border-l-amber-500', iconColor: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Funds Raised', value: `$${metrics.totalFunds.toLocaleString()}`, icon: Heart, accent: 'border-l-4 border-l-[oklch(0.45_0.20_22)]', iconColor: 'text-[oklch(0.45_0.20_22)]', bg: 'bg-[oklch(0.45_0.20_22)]/5' },
    { label: 'Active Cases', value: metrics.activeCases, icon: ClipboardList, accent: 'border-l-4 border-l-emerald-500', iconColor: 'text-emerald-600', bg: 'bg-emerald-50' },
  ];

  return (
    <div className="space-y-8 max-w-6xl">
      {/* Page title */}
      <div>
        <h1 className="text-2xl font-black text-[oklch(0.15_0.06_248)]">Admin Dashboard</h1>
        <p className="text-sm text-[oklch(0.50_0.04_240)] mt-1">Overview of all HomeBridge operations — pilot corridor: South Africa → Zimbabwe</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} className={`bg-white border border-gray-200 shadow-sm hover:shadow-md transition-shadow ${s.accent}`}>
              <CardContent className="p-5 space-y-3">
                <div className={`w-9 h-9 rounded-lg ${s.bg} flex items-center justify-center`}>
                  <Icon className={`w-4.5 h-4.5 ${s.iconColor}`} />
                </div>
                <div>
                  <div className="text-2xl font-black text-[oklch(0.15_0.06_248)]">{s.value}</div>
                  <div className="text-[11px] text-[oklch(0.55_0.03_240)] font-semibold uppercase tracking-wide mt-0.5">{s.label}</div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Pipeline breakdown + Urgent cases */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Pipeline status */}
        <Card className="bg-white border border-gray-200 shadow-sm">
          <CardContent className="p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[oklch(0.15_0.06_248)]">Case Pipeline</h3>
              <Link href="/admin/cases" className="text-xs text-[oklch(0.35_0.14_248)] font-bold hover:underline flex items-center gap-1">
                View all <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="space-y-3">
              {[
                { label: 'Pending Verification', count: pendingCases, color: 'bg-amber-400', total: cases.length },
                { label: 'Verified — Awaiting Sponsor', count: verifiedCases, color: 'bg-blue-500', total: cases.length },
                { label: 'Sponsored — Ready to Depart', count: sponsoredCases, color: 'bg-purple-500', total: cases.length },
                { label: 'Journey Completed', count: completedCases, color: 'bg-emerald-500', total: cases.length },
              ].map((row) => (
                <div key={row.label} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-[oklch(0.35_0.08_240)]">{row.label}</span>
                    <span className="text-[oklch(0.15_0.06_248)] font-black">{row.count}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${row.color}`}
                      style={{ width: row.total > 0 ? `${(row.count / row.total) * 100}%` : '0%' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* High priority cases */}
        <Card className="bg-white border border-gray-200 shadow-sm">
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[oklch(0.15_0.06_248)] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[oklch(0.45_0.20_22)]" />
                High Priority — Pending
              </h3>
              <span className="text-[10px] bg-red-50 text-red-600 border border-red-200 px-2 py-0.5 rounded-full font-bold uppercase">
                {highPriority.length} urgent
              </span>
            </div>

            {highPriority.length === 0 ? (
              <div className="text-center py-6 text-[oklch(0.55_0.03_240)] text-sm">
                No high-priority pending cases.
              </div>
            ) : (
              <div className="space-y-3">
                {highPriority.slice(0, 4).map((c) => (
                  <div key={c.id} className="flex items-start gap-3 p-3 rounded-xl bg-red-50 border border-red-100">
                    <div className="w-7 h-7 rounded-lg bg-[oklch(0.45_0.20_22)] flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-3.5 h-3.5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-[oklch(0.15_0.06_248)]">{c.fullName}</div>
                      <div className="text-[10px] text-[oklch(0.50_0.04_240)]">{c.currentLocationSa.split(' ')[0]} → {c.destinationZw} · Score: {c.vulnerabilityScore}%</div>
                    </div>
                    <Link href="/admin/cases" className="text-[oklch(0.35_0.14_248)] shrink-0">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            )}

            <Link href="/admin/cases">
              <div className="text-center pt-2">
                <span className="text-xs font-bold text-[oklch(0.35_0.14_248)] hover:underline cursor-pointer">
                  View all cases →
                </span>
              </div>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Recent donations */}
      <Card className="bg-white border border-gray-200 shadow-sm">
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[oklch(0.15_0.06_248)]">Recent Donations</h3>
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="divide-y divide-gray-100">
            {donations.slice(0, 5).map((d) => (
              <div key={d.id} className="py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center">
                    <Heart className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[oklch(0.15_0.06_248)]">{d.donorName}</div>
                    <div className="text-[10px] text-[oklch(0.55_0.03_240)]">{d.category} {d.caseId ? `· Case ${d.caseId}` : '· General Fund'}</div>
                  </div>
                </div>
                <div className="text-sm font-black text-emerald-600">${d.amount}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
