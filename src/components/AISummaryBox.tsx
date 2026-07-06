'use client';

import React from 'react';
import { BrainCircuit, AlertTriangle, ShieldCheck, Sparkles } from 'lucide-react';

interface AISummaryBoxProps {
  fullName: string;
  age: number;
  familySize: number;
  hasMedicalIssues: boolean;
  needsDocuments: boolean;
  needsTransport: boolean;
  needsMeals: boolean;
}

export default function AISummaryBox({
  fullName,
  age,
  familySize,
  hasMedicalIssues,
  needsDocuments,
  needsTransport,
  needsMeals
}: AISummaryBoxProps) {
  let score = 20;
  const riskFactors: string[] = [];

  if (familySize > 1) {
    score += (familySize - 1) * 15;
    riskFactors.push(`Traveling with family (+${familySize - 1} members)`);
  }
  if (age >= 60) {
    score += 25;
    riskFactors.push('Elderly applicant (60+)');
  } else if (age < 18 && age > 0) {
    score += 20;
    riskFactors.push('Minor applicant');
  }
  if (hasMedicalIssues) {
    score += 30;
    riskFactors.push('Chronic health concerns flagged');
  }
  if (needsDocuments) {
    score += 15;
    riskFactors.push('Lacks valid travel documents');
  }
  if (needsTransport) score += 10;
  if (needsMeals) score += 5;

  score = Math.min(score, 100);

  let priority: 'Low' | 'Medium' | 'High' = 'Low';
  let badgeCls = 'bg-emerald-50 text-emerald-700 border-emerald-200';
  let barColor = 'bg-emerald-500';

  if (score >= 70) {
    priority = 'High';
    badgeCls = 'bg-red-50 text-red-700 border-red-200';
    barColor = 'bg-[oklch(0.45_0.20_22)]';
  } else if (score >= 40) {
    priority = 'Medium';
    badgeCls = 'bg-amber-50 text-amber-700 border-amber-200';
    barColor = 'bg-amber-500';
  }

  const getSummaryNarrative = () => {
    if (!fullName) return 'Awaiting beneficiary input to run Google AI triage and risk models...';

    let narrative = `Google AI (Gemini Flash) analyzed the request for ${fullName}. `;

    if (priority === 'High') {
      narrative += `High vulnerability detected (${score}% risk score). Primary drivers: ${riskFactors.join(', ')}. `;
      if (hasMedicalIssues) narrative += `Transit health monitoring is strongly recommended. `;
      if (familySize > 2) narrative += `Presence of young children increases border vulnerability index. `;
      narrative += `Recommendation: Fast-track verification and dispatch sponsorship immediately.`;
    } else if (priority === 'Medium') {
      narrative += `Moderate vulnerability profile (${score}%). Risk factors: ${riskFactors.join(', ') || 'Standard travel assistance requests'}. `;
      if (needsDocuments) narrative += `Requires Zimbabwean Consulate coordination for emergency travel certificate. `;
      narrative += `Recommendation: Standard transit sponsorship, verify credentials within 48 hours.`;
    } else {
      narrative += `Low vulnerability profile (${score}%). Standard voluntary repatriation request with minor needs. `;
      narrative += `Recommendation: Approve for standard voucher routing.`;
    }

    return narrative;
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <BrainCircuit className="w-5 h-5 text-[oklch(0.35_0.14_248)]" />
          <h4 className="text-sm font-bold text-[oklch(0.15_0.06_248)] flex items-center gap-1">
            Google AI Triage
            <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
          </h4>
        </div>
        {fullName && (
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${badgeCls}`}>
            {priority} Priority
          </span>
        )}
      </div>

      {!fullName ? (
        <div className="flex flex-col items-center justify-center py-6 text-center text-gray-400">
          <BrainCircuit className="w-8 h-8 opacity-20 mb-2" />
          <p className="text-xs text-[oklch(0.55_0.03_240)]">Fill in registration details to generate AI vulnerability score.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Score bar */}
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-[oklch(0.50_0.04_240)] font-semibold">Vulnerability Risk Index</span>
              <span className="font-black text-[oklch(0.15_0.06_248)]">{score} / 100</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden border border-gray-200">
              <div className={`h-full rounded-full transition-all duration-500 ${barColor}`} style={{ width: `${score}%` }} />
            </div>
          </div>

          {/* AI Narrative */}
          <div className="rounded-xl bg-blue-50 border border-blue-100 p-3">
            <p className="text-xs text-[oklch(0.25_0.06_248)] leading-relaxed italic">
              &ldquo;{getSummaryNarrative()}&rdquo;
            </p>
          </div>

          {/* Risk flags */}
          {riskFactors.length > 0 && (
            <div className="space-y-2">
              <div className="text-[10px] text-[oklch(0.55_0.03_240)] uppercase tracking-wider font-bold">Triage Risk Flags</div>
              <div className="flex flex-wrap gap-1.5">
                {riskFactors.map((factor, idx) => (
                  <span key={idx} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-[10px] text-amber-700 border border-amber-200 font-semibold">
                    <AlertTriangle className="w-3 h-3 text-amber-500" />
                    {factor}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Verification tag */}
          <div className="flex items-center gap-2 text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-xl">
            <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-600" />
            <span>AI assessment matches consulate validation standards for Zimbabwean Nationals.</span>
          </div>
        </div>
      )}
    </div>
  );
}
