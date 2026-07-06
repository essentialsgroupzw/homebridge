'use client';

import React from 'react';
import { useSupabaseDb } from '@/hooks/useSupabaseDb';
import CommunicationLogs from '@/components/CommunicationLogs';
import {
  Activity, Mail, Phone, Heart, Users,
  TrendingUp, Zap, BarChart3,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function ImpactPage() {
  const { cases, donations, communicationLogs, metrics } = useSupabaseDb();

  const donationsByCategory = {
    Transport: donations.filter(d => d.category === 'Transport').reduce((s, d) => s + d.amount, 0),
    Meals: donations.filter(d => d.category === 'Meals').reduce((s, d) => s + d.amount, 0),
    Documents: donations.filter(d => d.category === 'Documents').reduce((s, d) => s + d.amount, 0),
    General: donations.filter(d => d.category === 'General').reduce((s, d) => s + d.amount, 0),
  };

  const totalDonated = Object.values(donationsByCategory).reduce((s, v) => s + v, 0);

  const categoryBars = [
    { label: 'Transport', value: donationsByCategory.Transport, color: 'bg-[oklch(0.35_0.14_248)]' },
    { label: 'Meals', value: donationsByCategory.Meals, color: 'bg-amber-400' },
    { label: 'Documents', value: donationsByCategory.Documents, color: 'bg-purple-500' },
    { label: 'General', value: donationsByCategory.General, color: 'bg-emerald-500' },
  ];

  const statusBreakdown = [
    { label: 'Pending', count: cases.filter(c => c.status === 'Pending').length, color: 'bg-amber-400', border: 'border-amber-200' },
    { label: 'Verified', count: cases.filter(c => c.status === 'Verified').length, color: 'bg-blue-500', border: 'border-blue-200' },
    { label: 'Sponsored', count: cases.filter(c => c.status === 'Sponsored').length, color: 'bg-purple-500', border: 'border-purple-200' },
    { label: 'Completed', count: cases.filter(c => c.status === 'Completed').length, color: 'bg-emerald-500', border: 'border-emerald-200' },
  ];

  return (
    <div className="space-y-8 max-w-6xl">
      <div>
        <h1 className="text-2xl font-black text-[oklch(0.15_0.06_248)]">Impact & Integration Logs</h1>
        <p className="text-sm text-[oklch(0.50_0.04_240)] mt-1">Live data from Resend, Twilio, Stripe, and the HomeBridge operations pipeline.</p>
      </div>

      {/* Integration badges */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Mail, label: 'Resend', desc: 'Email alerts', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
          { icon: Phone, label: 'Twilio', desc: 'SMS & WhatsApp', color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100' },
          { icon: Zap, label: 'Stripe', desc: 'Payments', color: 'text-violet-600', bg: 'bg-violet-50', border: 'border-violet-100' },
          { icon: Activity, label: 'Supabase', desc: 'Realtime DB', color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-100' },
        ].map((i) => {
          const Icon = i.icon;
          return (
            <div key={i.label} className={`flex items-center gap-3 p-4 rounded-xl bg-white border ${i.border} shadow-sm`}>
              <div className={`w-9 h-9 rounded-lg ${i.bg} flex items-center justify-center shrink-0`}>
                <Icon className={`w-4.5 h-4.5 ${i.color}`} />
              </div>
              <div>
                <div className="text-xs font-black text-[oklch(0.15_0.06_248)]">{i.label}</div>
                <div className="text-[10px] text-[oklch(0.55_0.03_240)]">{i.desc}</div>
              </div>
              <div className="ml-auto w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Donation breakdown chart */}
        <Card className="bg-white border border-gray-200 shadow-sm">
          <CardContent className="p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[oklch(0.15_0.06_248)] flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-emerald-500" />
                Donations by Category
              </h3>
              <span className="text-lg font-black text-emerald-600">${totalDonated.toLocaleString()}</span>
            </div>

            {totalDonated === 0 ? (
              <div className="py-8 text-center text-sm text-[oklch(0.55_0.03_240)]">No donations yet.</div>
            ) : (
              <div className="space-y-4">
                {categoryBars.map((bar) => (
                  <div key={bar.label} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-[oklch(0.35_0.08_240)]">{bar.label}</span>
                      <span className="text-[oklch(0.15_0.06_248)] font-black">${bar.value}</span>
                    </div>
                    <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${bar.color}`}
                        style={{ width: totalDonated > 0 ? `${(bar.value / totalDonated) * 100}%` : '0%' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Case status breakdown */}
        <Card className="bg-white border border-gray-200 shadow-sm">
          <CardContent className="p-6 space-y-5">
            <h3 className="text-base font-bold text-[oklch(0.15_0.06_248)] flex items-center gap-2">
              <Users className="w-4 h-4 text-[oklch(0.35_0.14_248)]" />
              Case Status Breakdown
            </h3>

            {cases.length === 0 ? (
              <div className="py-8 text-center text-sm text-[oklch(0.55_0.03_240)]">No cases registered yet.</div>
            ) : (
              <div className="space-y-3">
                {statusBreakdown.map((row) => (
                  <div key={row.label} className="flex items-center gap-3">
                    <div className={`w-2.5 h-2.5 rounded-full ${row.color} shrink-0`} />
                    <div className="flex-1 flex justify-between items-center">
                      <span className="text-xs font-semibold text-[oklch(0.35_0.08_240)]">{row.label}</span>
                      <span className="text-xs font-black text-[oklch(0.15_0.06_248)]">{row.count}</span>
                    </div>
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden max-w-[120px]">
                      <div
                        className={`h-full rounded-full ${row.color}`}
                        style={{ width: cases.length > 0 ? `${(row.count / cases.length) * 100}%` : '0%' }}
                      />
                    </div>
                  </div>
                ))}

                <div className="border-t border-gray-100 pt-3 grid grid-cols-2 gap-3 mt-4">
                  <div className="bg-gray-50 rounded-xl p-3 text-center">
                    <div className="text-lg font-black text-[oklch(0.15_0.06_248)]">{cases.length}</div>
                    <div className="text-[10px] text-[oklch(0.55_0.03_240)] uppercase font-bold tracking-wide">Total Cases</div>
                  </div>
                  <div className="bg-emerald-50 rounded-xl p-3 text-center">
                    <div className="text-lg font-black text-emerald-600">{metrics.totalReturned}</div>
                    <div className="text-[10px] text-[oklch(0.55_0.03_240)] uppercase font-bold tracking-wide">Safely Returned</div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Communication Logs */}
      <Card className="bg-white border border-gray-200 shadow-sm">
        <CardContent className="p-6">
          <h3 className="text-base font-bold text-[oklch(0.15_0.06_248)] flex items-center gap-2 mb-5">
            <Activity className="w-4 h-4 text-[oklch(0.45_0.20_22)]" />
            Live Communication Logs (Resend + Twilio)
          </h3>
          <CommunicationLogs logs={communicationLogs} />
        </CardContent>
      </Card>
    </div>
  );
}
