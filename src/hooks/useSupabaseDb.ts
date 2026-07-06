'use client';

import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { Case, Donation, CommunicationLog, ImpactMetrics } from '@/lib/types';

// ─── ID generators ────────────────────────────────────────────────────────────
const generateId = (prefix: string) =>
  `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;

// ─── Default metrics shape ─────────────────────────────────────────────────────
const emptyMetrics: ImpactMetrics = {
  totalReturned: 0,
  totalMeals: 0,
  totalFunds: 0,
  activeCases: 0,
};

// ─── Row → App type mappers ────────────────────────────────────────────────────
// Supabase uses snake_case columns; our app uses camelCase types.

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const rowToCase = (row: any): Case => ({
  id: row.id,
  fullName: row.full_name,
  passportNumber: row.passport_number ?? '',
  currentLocationSa: row.current_location_sa,
  destinationZw: row.destination_zw,
  travelDate: row.travel_date ?? '',
  familyMembersCount: row.family_members_count,
  vulnerabilityScore: row.vulnerability_score,
  status: row.status,
  needs: row.needs ?? [],
  aiPriority: row.ai_priority,
  aiSummary: row.ai_summary ?? '',
  createdAt: row.created_at,
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const rowToDonation = (row: any): Donation => ({
  id: row.id,
  caseId: row.case_id ?? undefined,
  donorName: row.donor_name ?? 'Anonymous',
  amount: row.amount,
  category: row.category,
  createdAt: row.created_at,
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const rowToLog = (row: any): CommunicationLog => ({
  id: row.id,
  type: row.type,
  recipient: row.recipient,
  subjectOrPreview: row.subject_or_preview,
  timestamp: row.timestamp,
  service: row.service,
});

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useSupabaseDb() {
  const [cases, setCases] = useState<Case[]>([]);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [communicationLogs, setCommunicationLogs] = useState<CommunicationLog[]>([]);
  const [metrics, setMetrics] = useState<ImpactMetrics>(emptyMetrics);
  const [loading, setLoading] = useState(true);

  // ── Compute metrics from live data ─────────────────────────────────────────
  const computeMetrics = useCallback(
    (liveCases: Case[], liveDonations: Donation[]) => {
      const totalFunds = liveDonations.reduce((s, d) => s + d.amount, 0);
      const totalReturned = liveCases
        .filter((c) => c.status === 'Completed')
        .reduce((s, c) => s + c.familyMembersCount, 0);
      const totalMeals = liveDonations
        .filter((d) => d.category === 'Meals')
        .reduce((s, d) => s + Math.floor(d.amount / 5), 0);
      const activeCases = liveCases.filter(
        (c) => c.status === 'Pending' || c.status === 'Verified'
      ).length;
      setMetrics({ totalFunds, totalReturned, totalMeals, activeCases });
    },
    []
  );

  // ── Initial load ────────────────────────────────────────────────────────────
  useEffect(() => {
    const load = async () => {
      setLoading(true);

      const [casesRes, donationsRes, logsRes] = await Promise.all([
        supabase.from('cases').select('*').order('created_at', { ascending: false }),
        supabase.from('donations').select('*').order('created_at', { ascending: false }),
        supabase
          .from('communication_logs')
          .select('*')
          .order('timestamp', { ascending: false })
          .limit(50),
      ]);

      const liveCases = (casesRes.data ?? []).map(rowToCase);
      const liveDonations = (donationsRes.data ?? []).map(rowToDonation);
      const liveLogs = (logsRes.data ?? []).map(rowToLog);

      setCases(liveCases);
      setDonations(liveDonations);
      setCommunicationLogs(liveLogs);
      computeMetrics(liveCases, liveDonations);
      setLoading(false);
    };

    load();
  }, [computeMetrics]);

  // ── Real-time subscriptions ─────────────────────────────────────────────────
  useEffect(() => {
    const channel = supabase
      .channel('homebridge-realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'cases' },
        async () => {
          const { data } = await supabase
            .from('cases')
            .select('*')
            .order('created_at', { ascending: false });
          const liveCases = (data ?? []).map(rowToCase);
          setCases(liveCases);
          computeMetrics(liveCases, donations);
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'donations' },
        async () => {
          const { data } = await supabase
            .from('donations')
            .select('*')
            .order('created_at', { ascending: false });
          const liveDonations = (data ?? []).map(rowToDonation);
          setDonations(liveDonations);
          computeMetrics(cases, liveDonations);
        }
      )
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'communication_logs' },
        (payload) => {
          setCommunicationLogs((prev) => [rowToLog(payload.new), ...prev]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [cases, donations, computeMetrics]);

  // ─────────────────────────────────────────────────────────────────────────────
  // MUTATIONS
  // ─────────────────────────────────────────────────────────────────────────────

  // 1. Register a new beneficiary case
  const addCase = async (newCaseData: Omit<Case, 'id' | 'status' | 'createdAt'>) => {
    const id = generateId('ZW');

    const { error } = await supabase.from('cases').insert({
      id,
      full_name: newCaseData.fullName,
      passport_number: newCaseData.passportNumber,
      current_location_sa: newCaseData.currentLocationSa,
      destination_zw: newCaseData.destinationZw,
      travel_date: newCaseData.travelDate,
      family_members_count: newCaseData.familyMembersCount,
      vulnerability_score: newCaseData.vulnerabilityScore,
      status: 'Pending',
      needs: newCaseData.needs,
      ai_priority: newCaseData.aiPriority,
      ai_summary: newCaseData.aiSummary,
    });

    if (error) { console.error('addCase error:', error); return id; }

    // Log registration notification
    await supabase.from('communication_logs').insert({
      id: generateId('LOG'),
      type: 'whatsapp',
      recipient: `+27 (WhatsApp) — ${newCaseData.fullName}`,
      subject_or_preview: `HomeBridge: Registration successful! Ref: ${id}. A case manager will review your application.`,
      timestamp: new Date().toISOString(),
      service: 'Twilio',
    });

    return id;
  };

  // 2. Verify a case (admin action)
  const verifyCase = async (caseId: string) => {
    const target = cases.find((c) => c.id === caseId);
    if (!target) return;

    await supabase.from('cases').update({ status: 'Verified' }).eq('id', caseId);

    await supabase.from('communication_logs').insert([
      {
        id: generateId('LOG'),
        type: 'sms',
        recipient: `+27 (SMS) — ${target.fullName}`,
        subject_or_preview: `HomeBridge: Your case ${caseId} is verified! It is now listed for donor sponsorship.`,
        timestamp: new Date().toISOString(),
        service: 'Twilio',
      },
      {
        id: generateId('LOG'),
        type: 'email',
        recipient: 'case-managers@homebridge.org',
        subject_or_preview: `Case verified: ${caseId} (${target.fullName}) listed for funding.`,
        timestamp: new Date().toISOString(),
        service: 'Resend',
      },
    ]);
  };

  // 3. Complete a case (admin action — journey finished)
  const completeCase = async (caseId: string) => {
    const target = cases.find((c) => c.id === caseId);
    if (!target) return;

    await supabase.from('cases').update({ status: 'Completed' }).eq('id', caseId);

    await supabase.from('communication_logs').insert({
      id: generateId('LOG'),
      type: 'whatsapp',
      recipient: `+263 (WhatsApp ZW) — ${target.fullName}`,
      subject_or_preview: `HomeBridge: Welcome home! Access your local reintegration support via our portal.`,
      timestamp: new Date().toISOString(),
      service: 'Twilio',
    });
  };

  // 4. Add a donation (called after Stripe payment succeeds)
  const addDonation = async (
    donorName: string,
    amount: number,
    category: Donation['category'],
    caseId?: string
  ) => {
    const id = generateId('TXN');
    const beneficiaryName = caseId
      ? cases.find((c) => c.id === caseId)?.fullName ?? 'General Fund'
      : 'General Fund';

    await supabase.from('donations').insert({
      id,
      case_id: caseId ?? null,
      donor_name: donorName || 'Anonymous Donor',
      amount,
      category,
    });

    // Sponsor the case if it's a direct case donation
    if (caseId) {
      await supabase.from('cases').update({ status: 'Sponsored' }).eq('id', caseId);

      await supabase.from('communication_logs').insert({
        id: generateId('LOG'),
        type: 'sms',
        recipient: `+27 (SMS) — ${beneficiaryName}`,
        subject_or_preview: `HomeBridge: Great news! Your journey has been sponsored. A case officer will contact you.`,
        timestamp: new Date().toISOString(),
        service: 'Twilio',
      });
    }

    // Email receipt to donor
    await supabase.from('communication_logs').insert({
      id: generateId('LOG'),
      type: 'email',
      recipient: `${donorName.toLowerCase().replace(/\s/g, '')}@donor.homebridge.org`,
      subject_or_preview: `HomeBridge Receipt: Thank you for sponsoring ${category} ($${amount.toFixed(2)}) for ${beneficiaryName}.`,
      timestamp: new Date().toISOString(),
      service: 'Resend',
    });
  };

  return {
    cases,
    donations,
    communicationLogs,
    metrics,
    loading,
    addCase,
    verifyCase,
    completeCase,
    addDonation,
  };
}
