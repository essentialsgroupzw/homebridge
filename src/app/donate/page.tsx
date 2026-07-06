'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import StripeCheckout from '@/components/StripeCheckout';
import { useSupabaseDb } from '@/hooks/useSupabaseDb';
import { Case, Donation } from '@/lib/types';
import {
  Heart,
  Truck,
  Utensils,
  FileText,
  CheckCircle2,
  Sparkles,
  Users,
  MapPin,
  DollarSign,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

// ─── Preset donation tiers ────────────────────────────────────────────────────

const presetTiers = [
  {
    amount: 25,
    label: 'Meal Sponsor',
    description: 'Feeds a family of four for an entire day at the Beitbridge transit centre.',
    icon: Utensils,
    color: 'border-amber-200 bg-amber-50',
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
    highlight: false,
  },
  {
    amount: 80,
    label: 'Document Sponsor',
    description: 'Covers the cost of one emergency travel certificate or consulate fee.',
    icon: FileText,
    color: 'border-blue-200 bg-blue-50',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    highlight: false,
  },
  {
    amount: 120,
    label: 'Transit Sponsor',
    description: 'Sponsors a full bus ticket from South Africa to Zimbabwe, including border transit.',
    icon: Truck,
    color: 'border-[oklch(0.35_0.14_248)]/30 bg-[oklch(0.35_0.14_248)]/5',
    iconBg: 'bg-[oklch(0.35_0.14_248)]/10',
    iconColor: 'text-[oklch(0.35_0.14_248)]',
    highlight: true,
  },
  {
    amount: 250,
    label: 'Full Journey',
    description: "Fully sponsors one person's complete repatriation — transport, meals, and documents.",
    icon: Heart,
    color: 'border-[oklch(0.45_0.20_22)]/30 bg-[oklch(0.45_0.20_22)]/5',
    iconBg: 'bg-[oklch(0.45_0.20_22)]/10',
    iconColor: 'text-[oklch(0.45_0.20_22)]',
    highlight: false,
  },
];

// ─── Impact stats ─────────────────────────────────────────────────────────────

const impactStats = [
  { value: '$25', label: 'Feeds a family for a day' },
  { value: '$80', label: 'Emergency travel document' },
  { value: '$120', label: 'One full bus ticket home' },
  { value: '$250', label: 'Complete journey sponsorship' },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function DonatePage() {
  const { cases, addDonation } = useSupabaseDb();

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutTarget, setCheckoutTarget] = useState<{
    caseId?: string;
    beneficiaryName?: string;
    category: Donation['category'];
    amount: number;
  } | null>(null);

  // General fund state
  const [selectedPreset, setSelectedPreset] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [customFocused, setCustomFocused] = useState(false);

  // Case filter
  const [filter, setFilter] = useState<'All' | 'Transport' | 'Meals' | 'Documents'>('All');

  const sponsorableCases = cases.filter(
    (c) =>
      (c.status === 'Verified' || c.status === 'Sponsored') &&
      (filter === 'All' || c.needs.includes(filter))
  );

  const resolvedAmount = customAmount && parseFloat(customAmount) > 0
    ? parseFloat(customAmount)
    : selectedPreset ?? 0;

  const handleGeneralDonate = () => {
    if (resolvedAmount <= 0) return;
    setCheckoutTarget({ category: 'General', amount: resolvedAmount });
    setIsCheckoutOpen(true);
  };

  const handleSponsor = (c: Case, amount: number) => {
    setCheckoutTarget({
      caseId: c.id,
      beneficiaryName: c.fullName,
      category: c.needs[0] as Donation['category'],
      amount,
    });
    setIsCheckoutOpen(true);
  };

  const handleCheckoutSuccess = (donorName: string) => {
    if (checkoutTarget) {
      addDonation(donorName, checkoutTarget.amount, checkoutTarget.category, checkoutTarget.caseId);
    }
    setCheckoutTarget(null);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[oklch(0.985_0.002_240)]">
      <Navbar />

      {/* Stripe modal */}
      {checkoutTarget && (
        <StripeCheckout
          isOpen={isCheckoutOpen}
          onClose={() => setIsCheckoutOpen(false)}
          caseId={checkoutTarget.caseId}
          beneficiaryName={checkoutTarget.beneficiaryName}
          category={checkoutTarget.category}
          amount={checkoutTarget.amount}
          onSuccess={handleCheckoutSuccess}
        />
      )}

      {/* ═══════════════════════════════════════
          HERO HEADER
      ═══════════════════════════════════════ */}
      <div className="relative bg-[oklch(0.22_0.06_248)] overflow-hidden">
        {/* Subtle background image */}
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/donate-community.jpg"
            alt=""
            fill
            className="object-cover object-center"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.22_0.06_248)] via-[oklch(0.22_0.06_248)]/90 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 py-14">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-5">
            <Heart className="w-3.5 h-3.5 text-[oklch(0.72_0.16_80)]" />
            <span className="text-white text-xs font-bold uppercase tracking-widest">Donor Sponsorship Portal</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white leading-[1.05] max-w-2xl">
            Your donation builds
            <span className="text-[oklch(0.72_0.16_80)]"> a bridge home.</span>
          </h1>
          <p className="text-[oklch(0.70_0.03_240)] mt-4 text-base max-w-lg leading-relaxed">
            Every contribution directly funds a real person's journey — transport, meals, or travel documents.
            Transparent. Tracked. Impactful.
          </p>

          {/* Impact strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8 max-w-2xl">
            {impactStats.map((s) => (
              <div key={s.value} className="bg-white/8 border border-white/15 rounded-xl px-4 py-3 backdrop-blur-sm">
                <div className="text-lg font-black text-[oklch(0.72_0.16_80)]">{s.value}</div>
                <div className="text-[10px] text-white/60 font-semibold leading-tight mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════
          MAIN CONTENT
      ═══════════════════════════════════════ */}
      <div className="max-w-7xl mx-auto w-full px-6 py-14 space-y-16">

        {/* ── GENERAL FUND SECTION ── */}
        <section>
          <div className="grid lg:grid-cols-5 gap-8 items-start">
            {/* Left: custom hero card + preset tiers */}
            <div className="lg:col-span-3 space-y-5">
              <div>
                <div className="inline-flex items-center gap-1.5 bg-[oklch(0.72_0.16_80)]/10 border border-[oklch(0.72_0.16_80)]/25 rounded-full px-3 py-1 mb-3">
                  <Sparkles className="w-3 h-3 text-[oklch(0.55_0.12_80)]" />
                  <span className="text-[oklch(0.45_0.10_80)] text-[10px] font-bold uppercase tracking-widest">General Operations Fund</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-[oklch(0.15_0.06_248)] leading-tight">
                  Choose your impact
                </h2>
                <p className="text-sm text-[oklch(0.45_0.06_240)] mt-2 leading-relaxed max-w-lg">
                  Enter any amount — every dollar goes directly to active repatriation operations. Or pick a preset below.
                </p>
              </div>

              {/* ── BIG CUSTOM AMOUNT CARD (top, hero) ── */}
              <div className={`bg-white rounded-2xl border-2 shadow-md transition-all duration-200 overflow-hidden ${
                customFocused || customAmount
                  ? 'border-[oklch(0.45_0.20_22)] shadow-lg shadow-[oklch(0.45_0.20_22)]/10'
                  : 'border-gray-200 hover:border-gray-300 hover:shadow-lg'
              }`}>
                {/* Card top bar */}
                <div className="bg-gradient-to-r from-[oklch(0.45_0.20_22)] to-[oklch(0.40_0.20_22)] px-6 py-4 flex items-center justify-between">
                  <div>
                    <div className="text-white font-black text-base">Donate Any Amount</div>
                    <div className="text-white/70 text-xs font-medium mt-0.5">Your generosity, your way</div>
                  </div>
                  <Heart className="w-7 h-7 text-white/30 fill-white/20" />
                </div>

                {/* Amount input row */}
                <div className="px-6 py-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className={`text-4xl font-black transition-colors duration-200 ${
                      customAmount && parseFloat(customAmount) > 0
                        ? 'text-[oklch(0.45_0.20_22)]'
                        : 'text-gray-300'
                    }`}>$</span>
                    <input
                      id="custom-amount"
                      type="number"
                      min="1"
                      step="1"
                      placeholder="0"
                      value={customAmount}
                      onFocus={() => {
                        setCustomFocused(true);
                        setSelectedPreset(null);
                      }}
                      onBlur={() => setCustomFocused(false)}
                      onChange={(e) => {
                        setCustomAmount(e.target.value);
                        setSelectedPreset(null);
                      }}
                      className="flex-1 text-5xl font-black text-[oklch(0.15_0.06_248)] placeholder-gray-200 bg-transparent border-none outline-none min-w-0 w-full"
                    />
                    {customAmount && parseFloat(customAmount) > 0 && (
                      <span className="text-sm font-bold text-[oklch(0.50_0.04_240)] shrink-0 self-end pb-1">USD</span>
                    )}
                  </div>

                  <div className="h-px bg-gray-100" />

                  <Button
                    onClick={handleGeneralDonate}
                    disabled={resolvedAmount <= 0}
                    className={`w-full h-13 text-base font-black rounded-xl flex items-center justify-center gap-2.5 transition-all duration-200 ${
                      resolvedAmount > 0
                        ? 'bg-[oklch(0.45_0.20_22)] hover:bg-[oklch(0.40_0.20_22)] text-white shadow-md hover:shadow-xl hover:shadow-[oklch(0.45_0.20_22)]/25'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${resolvedAmount > 0 ? 'fill-white/25' : ''}`} />
                    {resolvedAmount > 0
                      ? `Donate $${resolvedAmount % 1 === 0 ? resolvedAmount : resolvedAmount.toFixed(2)} Now`
                      : 'Enter an amount above'}
                  </Button>
                </div>
              </div>

              {/* ── Divider with label ── */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-gray-200" />
                <span className="text-xs text-[oklch(0.55_0.03_240)] font-bold uppercase tracking-widest">or choose a preset</span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>

              {/* ── Preset tier cards ── */}
              <div className="grid sm:grid-cols-2 gap-3">
                {presetTiers.map((tier) => {
                  const Icon = tier.icon;
                  const isSelected = selectedPreset === tier.amount && !customAmount;
                  return (
                    <button
                      key={tier.amount}
                      onClick={() => {
                        setSelectedPreset(tier.amount);
                        setCustomAmount('');
                      }}
                      className={`relative text-left group p-4 rounded-2xl border-2 transition-all duration-200 ${
                        isSelected
                          ? 'border-[oklch(0.35_0.14_248)] bg-[oklch(0.35_0.14_248)]/8 shadow-md'
                          : `${tier.color} hover:border-[oklch(0.35_0.14_248)]/50 hover:shadow-sm`
                      }`}
                    >
                      {tier.highlight && !isSelected && (
                        <span className="absolute -top-2.5 left-4 px-2 py-0.5 bg-[oklch(0.35_0.14_248)] text-white text-[9px] font-black uppercase tracking-widest rounded-full">
                          Most Popular
                        </span>
                      )}
                      {isSelected && (
                        <span className="absolute top-3 right-3 w-5 h-5 rounded-full bg-[oklch(0.35_0.14_248)] flex items-center justify-center">
                          <CheckCircle2 className="w-3 h-3 text-white" />
                        </span>
                      )}
                      <div className={`w-9 h-9 rounded-xl ${tier.iconBg} flex items-center justify-center mb-3`}>
                        <Icon className={`w-4 h-4 ${tier.iconColor}`} />
                      </div>
                      <div className="text-xl font-black text-[oklch(0.15_0.06_248)]">${tier.amount}</div>
                      <div className="text-xs font-bold text-[oklch(0.25_0.06_248)] mt-0.5">{tier.label}</div>
                      <p className="text-[11px] text-[oklch(0.50_0.04_240)] mt-1.5 leading-relaxed">{tier.description}</p>
                    </button>
                  );
                })}
              </div>

              {/* Preset donate button (only when preset selected) */}
              {selectedPreset && !customAmount && (
                <Button
                  onClick={handleGeneralDonate}
                  className="w-full h-13 text-base font-black rounded-xl bg-[oklch(0.45_0.20_22)] hover:bg-[oklch(0.40_0.20_22)] text-white shadow-md hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  <Heart className="w-5 h-5 fill-white/25" />
                  Donate ${selectedPreset} Now
                </Button>
              )}

              {/* Trust badges */}
              <div className="flex flex-wrap gap-4 pt-1">
                {[
                  { icon: ShieldCheck, text: 'Stripe Encrypted' },
                  { icon: CheckCircle2, text: '100% to Operations' },
                  { icon: FileText, text: 'Receipt via Resend' },
                ].map((b) => {
                  const BIcon = b.icon;
                  return (
                    <div key={b.text} className="flex items-center gap-1.5 text-xs text-[oklch(0.50_0.04_240)] font-semibold">
                      <BIcon className="w-3.5 h-3.5 text-emerald-500" />
                      {b.text}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: image + quote */}
            <div className="lg:col-span-2 space-y-4">
              <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[3/4]">
                <Image
                  src="/donate-community.jpg"
                  alt="HomeBridge volunteer handing travel documents to a family"
                  fill
                  className="object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.22_0.06_248)]/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white text-sm font-semibold leading-relaxed italic">
                    &ldquo;My children were terrified at the border. The HomeBridge team was there every step.&rdquo;
                  </p>
                  <p className="text-white/60 text-xs font-bold mt-1.5">— Chipo M., returned to Bulawayo</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── VERIFIED CASES ── */}
        <section className="space-y-7">
          <div className="border-t border-gray-200 pt-10">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-5">
              <div>
                <div className="inline-flex items-center gap-1.5 bg-[oklch(0.35_0.14_248)]/8 border border-[oklch(0.35_0.14_248)]/15 rounded-full px-3 py-1 mb-3">
                  <Users className="w-3 h-3 text-[oklch(0.35_0.14_248)]" />
                  <span className="text-[oklch(0.35_0.14_248)] text-[10px] font-bold uppercase tracking-widest">Direct Case Sponsorship</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-[oklch(0.15_0.06_248)] leading-tight">
                  Sponsor a verified case
                </h2>
                <p className="text-sm text-[oklch(0.50_0.04_240)] mt-2 max-w-lg leading-relaxed">
                  Every case below has been verified by a trained case manager. Your donation is linked directly to this individual's journey — you'll receive a status update when they arrive home.
                </p>
              </div>

              {/* Filter pills */}
              <div className="flex gap-1.5 bg-white border border-gray-200 rounded-xl p-1 text-xs shadow-sm shrink-0">
                {(['All', 'Transport', 'Meals', 'Documents'] as const).map((f) => {
                  const count = f === 'All'
                    ? sponsorableCases.length
                    : sponsorableCases.filter(c => c.needs.includes(f)).length;
                  return (
                    <button
                      key={f}
                      onClick={() => setFilter(f)}
                      className={`px-3 py-1.5 rounded-lg font-bold transition-all duration-200 ${
                        filter === f
                          ? 'bg-[oklch(0.35_0.14_248)] text-white shadow'
                          : 'text-[oklch(0.50_0.04_240)] hover:text-[oklch(0.15_0.06_248)] hover:bg-gray-50'
                      }`}
                    >
                      {f}
                      <span className={`ml-1 ${filter === f ? 'text-white/70' : 'text-gray-400'}`}>({count})</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {sponsorableCases.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-16 text-center">
              <Heart className="w-10 h-10 text-gray-200 mx-auto mb-4" />
              <p className="text-[oklch(0.50_0.04_240)] font-semibold">No verified cases available right now.</p>
              <p className="text-xs text-gray-400 mt-1">Cases appear here once a case manager has reviewed and approved them.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {sponsorableCases.map((c) => {
                const isSponsored = c.status === 'Sponsored';
                let totalCost = 0;
                if (c.needs.includes('Transport')) totalCost += 120 + (c.familyMembersCount - 1) * 60;
                if (c.needs.includes('Meals')) totalCost += 20 * c.familyMembersCount;
                if (c.needs.includes('Documents')) totalCost += 40;

                const priorityStripe =
                  c.aiPriority === 'High' ? 'bg-[oklch(0.45_0.20_22)]'
                  : c.aiPriority === 'Medium' ? 'bg-amber-400'
                  : 'bg-emerald-400';

                return (
                  <div
                    key={c.id}
                    className={`bg-white rounded-2xl border shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden group ${
                      isSponsored ? 'border-emerald-200' : 'border-gray-200 hover:border-[oklch(0.35_0.14_248)]/25'
                    }`}
                  >
                    {/* Priority stripe */}
                    <div className={`h-1.5 w-full ${priorityStripe}`} />

                    <div className="p-5 flex flex-col gap-4 flex-1">
                      {/* Header */}
                      <div className="flex justify-between items-start gap-3">
                        <div className="min-w-0">
                          <div className="font-mono text-[10px] text-[oklch(0.60_0.03_240)] font-bold tracking-wider">{c.id}</div>
                          <div className="text-base font-black text-[oklch(0.15_0.06_248)] mt-0.5 truncate">{c.fullName}</div>
                          <div className="flex items-center gap-1.5 text-xs text-[oklch(0.50_0.04_240)] mt-0.5">
                            <MapPin className="w-3 h-3 shrink-0" />
                            {c.currentLocationSa.split('(')[0].trim()} → {c.destinationZw}
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-1.5 shrink-0">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                            c.aiPriority === 'High' ? 'bg-red-50 text-red-700 border-red-200'
                            : c.aiPriority === 'Medium' ? 'bg-amber-50 text-amber-700 border-amber-200'
                            : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          }`}>
                            {c.aiPriority} Priority
                          </span>
                          {isSponsored && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                              <CheckCircle2 className="w-2.5 h-2.5" /> Sponsored
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Need tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {c.needs.map((n, i) => (
                          <span key={i} className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gray-100 text-[10px] text-[oklch(0.35_0.08_240)] font-semibold border border-gray-200">
                            {n === 'Transport' && <Truck className="w-2.5 h-2.5" />}
                            {n === 'Meals' && <Utensils className="w-2.5 h-2.5" />}
                            {n === 'Documents' && <FileText className="w-2.5 h-2.5" />}
                            {n}
                          </span>
                        ))}
                        <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gray-100 text-[10px] text-[oklch(0.35_0.08_240)] font-semibold border border-gray-200">
                          <Users className="w-2.5 h-2.5" />
                          {c.familyMembersCount} traveler{c.familyMembersCount > 1 ? 's' : ''}
                        </span>
                      </div>

                      {/* AI snippet */}
                      <p className="text-xs text-[oklch(0.50_0.04_240)] italic leading-relaxed line-clamp-2 bg-blue-50 border border-blue-100 rounded-xl px-3 py-2">
                        {c.aiSummary.replace('AI Triage: ', '')}
                      </p>

                      {/* Progress */}
                      <div className="space-y-1.5 mt-auto">
                        <div className="flex justify-between items-center text-xs font-bold">
                          <span className="text-[oklch(0.50_0.04_240)]">Funding goal</span>
                          <span className="text-[oklch(0.15_0.06_248)]">
                            ${isSponsored ? totalCost : 0} / ${totalCost}
                          </span>
                        </div>
                        <Progress value={isSponsored ? 100 : 0} className="h-2.5 bg-gray-100 rounded-full" />
                      </div>
                    </div>

                    {/* CTA footer */}
                    <div className={`px-5 py-4 border-t border-gray-100 flex justify-between items-center ${isSponsored ? 'bg-emerald-50/50' : 'bg-gray-50/50'}`}>
                      <div>
                        <div className="text-[10px] text-[oklch(0.55_0.03_240)] uppercase font-bold tracking-wide">Total needed</div>
                        <div className="text-xl font-black text-emerald-600">${totalCost}</div>
                      </div>
                      {!isSponsored ? (
                        <Button
                          onClick={() => handleSponsor(c, totalCost)}
                          className="bg-[oklch(0.45_0.20_22)] hover:bg-[oklch(0.40_0.20_22)] text-white font-bold text-xs px-5 py-2.5 h-auto rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 group-hover:scale-[1.02]"
                        >
                          <Heart className="w-3.5 h-3.5 fill-white/20" />
                          Sponsor Now
                        </Button>
                      ) : (
                        <span className="text-emerald-600 text-sm font-black flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4" /> Fully Funded
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* Footer */}
      <footer className="mt-auto bg-[oklch(0.22_0.06_248)] py-8 text-center">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[oklch(0.55_0.03_240)]">
          <p>HomeBridge Humanitarian Platform • Pilot: South Africa → Zimbabwe • © 2026</p>
          <p>Payments processed securely via <strong className="text-[oklch(0.70_0.03_240)]">Stripe</strong>. Receipts sent via <strong className="text-[oklch(0.70_0.03_240)]">Resend</strong>.</p>
        </div>
      </footer>
    </div>
  );
}
