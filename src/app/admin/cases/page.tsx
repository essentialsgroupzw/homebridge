'use client';

import React, { useState } from 'react';
import { useSupabaseDb } from '@/hooks/useSupabaseDb';
import { Case } from '@/lib/types';
import MapboxPreview from '@/components/MapboxPreview';
import {
  ShieldCheck, Clock, CheckCircle2, Star, Filter,
  ArrowUpDown, ChevronDown, ChevronUp, Users, MapPin,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';

const statusConfig = {
  Pending: { label: 'Pending', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', dot: 'bg-amber-400' },
  Verified: { label: 'Verified', bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', dot: 'bg-blue-500' },
  Sponsored: { label: 'Sponsored', bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200', dot: 'bg-purple-500' },
  Completed: { label: 'Completed', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', dot: 'bg-emerald-500' },
};

const priorityConfig = {
  High: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' },
  Medium: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  Low: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
};

export default function CasesPage() {
  const { cases, verifyCase, completeCase } = useSupabaseDb();
  const [cmFilter, setCmFilter] = useState<'All' | 'Pending' | 'Verified' | 'Sponsored' | 'Completed'>('All');
  const [cmSort, setCmSort] = useState<'date' | 'priority'>('priority');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredCases = cases
    .filter((c) => cmFilter === 'All' || c.status === cmFilter)
    .sort((a, b) => {
      if (cmSort === 'priority') {
        const order = { High: 0, Medium: 1, Low: 2 };
        return order[a.aiPriority as keyof typeof order] - order[b.aiPriority as keyof typeof order];
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-[oklch(0.15_0.06_248)]">Case Manager Queue</h1>
          <p className="text-sm text-[oklch(0.50_0.04_240)] mt-1">Review, verify, and advance cases through the repatriation pipeline.</p>
        </div>
        <div className="flex items-center gap-3 text-xs">
          {(['All', 'Pending', 'Verified', 'Sponsored', 'Completed'] as const).map((f) => {
            const count = f === 'All' ? cases.length : cases.filter(c => c.status === f).length;
            return (
              <button key={f} onClick={() => setCmFilter(f)}
                className={`px-3 py-1.5 rounded-xl font-bold border transition-all ${
                  cmFilter === f
                    ? 'bg-[oklch(0.35_0.14_248)] text-white border-[oklch(0.35_0.14_248)]'
                    : 'bg-white text-[oklch(0.50_0.04_240)] border-gray-200 hover:bg-gray-50'
                }`}
              >
                {f} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Select value={cmSort} onValueChange={(v) => setCmSort(v as 'date' | 'priority')}>
          <SelectTrigger className="w-40 bg-white border-gray-200 text-[oklch(0.25_0.06_248)] text-xs h-9">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-white border-gray-200">
            <SelectItem value="priority">Sort: Priority</SelectItem>
            <SelectItem value="date">Sort: Date</SelectItem>
          </SelectContent>
        </Select>
        <span className="text-xs text-[oklch(0.55_0.03_240)]">{filteredCases.length} case{filteredCases.length !== 1 ? 's' : ''} shown</span>
      </div>

      {filteredCases.length === 0 ? (
        <Card className="bg-white border border-gray-200 shadow-sm">
          <CardContent className="py-14 text-center">
            <ShieldCheck className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <p className="text-[oklch(0.50_0.04_240)] font-medium">No cases in this category.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredCases.map((c) => {
            const sc = statusConfig[c.status];
            const pc = priorityConfig[c.aiPriority as keyof typeof priorityConfig];
            const isExpanded = expandedId === c.id;

            return (
              <Card key={c.id} className={`bg-white border shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden ${
                c.aiPriority === 'High' && c.status === 'Pending' ? 'border-red-200' : 'border-gray-200'
              }`}>
                {/* Priority accent stripe */}
                <div className={`h-1 w-full ${
                  c.aiPriority === 'High' ? 'bg-[oklch(0.45_0.20_22)]'
                  : c.aiPriority === 'Medium' ? 'bg-amber-400'
                  : 'bg-emerald-400'
                }`} />

                <CardContent className="p-5">
                  {/* Summary row */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1">
                      <div className={`flex h-10 w-10 shrink-0 rounded-xl items-center justify-center ${pc.bg} border ${pc.border}`}>
                        <ShieldCheck className={`w-4 h-4 ${pc.text}`} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-black text-[oklch(0.15_0.06_248)]">{c.fullName}</span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${sc.bg} ${sc.text} ${sc.border} flex items-center gap-1`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
                            {sc.label}
                          </span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${pc.bg} ${pc.text} ${pc.border}`}>
                            AI: {c.aiPriority}
                          </span>
                        </div>
                        <div className="text-xs text-[oklch(0.50_0.04_240)] mt-0.5 flex items-center gap-2 flex-wrap">
                          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{c.currentLocationSa.split('(')[0].trim()} → {c.destinationZw}</span>
                          <span>·</span>
                          <span className="font-mono">{c.id}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {/* Action buttons */}
                      {c.status === 'Pending' && (
                        <Button onClick={() => verifyCase(c.id)}
                          className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold h-8 px-3 flex items-center gap-1 rounded-lg">
                          <ShieldCheck className="w-3.5 h-3.5" /> Verify
                        </Button>
                      )}
                      {c.status === 'Sponsored' && (
                        <Button onClick={() => completeCase(c.id)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold h-8 px-3 flex items-center gap-1 rounded-lg">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Mark Complete
                        </Button>
                      )}
                      <button
                        onClick={() => setExpandedId(isExpanded ? null : c.id)}
                        className="flex items-center gap-1 text-xs text-[oklch(0.50_0.04_240)] hover:text-[oklch(0.15_0.06_248)] font-semibold transition-colors"
                      >
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        {isExpanded ? 'Less' : 'Details'}
                      </button>
                    </div>
                  </div>

                  {/* Expanded detail */}
                  {isExpanded && (
                    <div className="mt-5 pt-5 border-t border-gray-100 grid md:grid-cols-2 gap-6 animate-in fade-in duration-200">
                      {/* Case details */}
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-3 text-xs">
                          {[
                            { label: 'Travel Date', value: c.travelDate || '—' },
                            { label: 'Passport / ID', value: c.passportNumber || 'N/A' },
                            { label: 'Vulnerability Score', value: `${c.vulnerabilityScore}%` },
                            { label: 'Registered', value: new Date(c.createdAt).toLocaleDateString() },
                          ].map((row) => (
                            <div key={row.label} className="bg-gray-50 rounded-lg p-2.5 border border-gray-100">
                              <div className="text-[oklch(0.55_0.03_240)] uppercase tracking-wide text-[9px] font-bold">{row.label}</div>
                              <div className="text-[oklch(0.15_0.06_248)] font-bold mt-0.5">{row.value}</div>
                            </div>
                          ))}
                        </div>

                        <div>
                          <div className="text-[10px] text-[oklch(0.55_0.03_240)] font-bold uppercase tracking-wide mb-2">Needs</div>
                          <div className="flex flex-wrap gap-1.5">
                            {c.needs.map((n, i) => (
                              <span key={i} className="px-2.5 py-1 rounded-lg bg-gray-100 text-xs text-[oklch(0.35_0.08_240)] font-semibold border border-gray-200">{n}</span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <div className="text-[10px] text-[oklch(0.55_0.03_240)] font-bold uppercase tracking-wide mb-2">Vulnerability Progress</div>
                          <div className="flex items-center gap-2">
                            <Progress value={c.vulnerabilityScore} className="flex-1 h-2" />
                            <span className="text-xs font-black text-[oklch(0.15_0.06_248)]">{c.vulnerabilityScore}%</span>
                          </div>
                        </div>

                        <div>
                          <div className="text-[10px] text-[oklch(0.55_0.03_240)] font-bold uppercase tracking-wide mb-2">AI Assessment (Google Gemini)</div>
                          <p className="text-xs text-[oklch(0.35_0.08_240)] italic leading-relaxed bg-blue-50 border border-blue-100 rounded-xl p-3">
                            {c.aiSummary}
                          </p>
                        </div>
                      </div>

                      {/* Map preview */}
                      <div className="rounded-xl overflow-hidden border border-gray-200 bg-gray-50 min-h-[200px]">
                        <MapboxPreview />
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
