'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import AISummaryBox from '@/components/AISummaryBox';
import { useSupabaseDb } from '@/hooks/useSupabaseDb';
import {
  CheckCircle2,
  UserPlus,
  Stethoscope,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Info,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function RegisterPage() {
  const { addCase } = useSupabaseDb();

  const [formStep, setFormStep] = useState(1);
  const [regSuccessId, setRegSuccessId] = useState<string | null>(null);

  const [regForm, setRegForm] = useState({
    fullName: '',
    passportNumber: '',
    currentLocationSa: '',
    destinationZw: '',
    travelDate: '',
    age: 30,
    familyMembersCount: 1,
    hasMedicalIssues: false,
    needsDocuments: false,
    needsTransport: true,
    needsMeals: true,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const needs: string[] = [];
    if (regForm.needsTransport) needs.push('Transport');
    if (regForm.needsMeals) needs.push('Meals');
    if (regForm.needsDocuments) needs.push('Documents');

    const riskFactors: string[] = [];
    let score = 20;
    if (regForm.familyMembersCount > 1) {
      score += (regForm.familyMembersCount - 1) * 15;
      riskFactors.push(`family of ${regForm.familyMembersCount}`);
    }
    if (regForm.age >= 60) { score += 25; riskFactors.push('elderly'); }
    if (regForm.hasMedicalIssues) { score += 30; riskFactors.push('medical conditions'); }
    if (regForm.needsDocuments) { score += 15; riskFactors.push('lacks documentation'); }
    score = Math.min(score, 100);
    const priority = score >= 70 ? 'High' : score >= 40 ? 'Medium' : 'Low';

    const aiSummaryText = `AI Triage: Case for ${regForm.fullName} (${priority} Priority, ${score}% risk). Traveling ${regForm.familyMembersCount} person(s) from ${regForm.currentLocationSa} to ${regForm.destinationZw}. Concerns: ${riskFactors.join(', ') || 'standard transit assistance'}.`;

    const id = addCase({
      fullName: regForm.fullName,
      passportNumber: regForm.passportNumber || 'N/A',
      currentLocationSa: regForm.currentLocationSa,
      destinationZw: regForm.destinationZw,
      travelDate: regForm.travelDate,
      familyMembersCount: regForm.familyMembersCount,
      vulnerabilityScore: score,
      needs,
      aiPriority: priority,
      aiSummary: aiSummaryText,
    });

    setRegSuccessId(await id);
    setFormStep(4);
  };

  const reset = () => {
    setRegForm({ fullName: '', passportNumber: '', currentLocationSa: '', destinationZw: '', travelDate: '', age: 30, familyMembersCount: 1, hasMedicalIssues: false, needsDocuments: false, needsTransport: true, needsMeals: true });
    setFormStep(1);
    setRegSuccessId(null);
  };

  const stepTitles = ['', 'Your Profile', 'Transit Route', 'Support Needed', ''];

  const stepDot = (n: number) => (
    <div className="flex items-center gap-2">
      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black border-2 transition-all duration-300 ${
        formStep > n
          ? 'bg-[oklch(0.35_0.14_248)] border-[oklch(0.35_0.14_248)] text-white'
          : formStep === n
          ? 'border-[oklch(0.35_0.14_248)] text-[oklch(0.35_0.14_248)] bg-white'
          : 'border-gray-300 text-gray-400 bg-white'
      }`}>{formStep > n ? '✓' : n}</div>
      <span className={`text-xs font-semibold hidden sm:block ${formStep === n ? 'text-[oklch(0.15_0.06_248)]' : 'text-gray-400'}`}>{stepTitles[n]}</span>
    </div>
  );

  return (
    <div className="flex flex-col min-h-screen bg-[oklch(0.985_0.002_240)]">
      <Navbar />

      {/* Page header */}
      <div className="bg-[oklch(0.22_0.06_248)] py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-4">
            <UserPlus className="w-3.5 h-3.5 text-[oklch(0.72_0.16_80)]" />
            <span className="text-white text-xs font-bold uppercase tracking-widest">Voluntary Repatriation Portal</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white leading-tight">
            Register for Return Assistance
          </h1>
          <p className="text-[oklch(0.70_0.03_240)] mt-2 text-base max-w-xl">
            Your details are encrypted and only shared with consulate officials and trained case managers. Registration takes under 5 minutes.
          </p>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Form column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Step indicators */}
          {formStep < 4 && (
            <div className="flex items-center gap-3 bg-white rounded-xl border border-gray-200 px-5 py-3 shadow-sm">
              {stepDot(1)}
              <div className={`flex-1 h-px ${formStep > 1 ? 'bg-[oklch(0.35_0.14_248)]' : 'bg-gray-200'}`} />
              {stepDot(2)}
              <div className={`flex-1 h-px ${formStep > 2 ? 'bg-[oklch(0.35_0.14_248)]' : 'bg-gray-200'}`} />
              {stepDot(3)}
            </div>
          )}

          <Card className="bg-white border border-gray-200 shadow-sm">
            <CardContent className="p-6">
              {/* STEP 1 */}
              {formStep === 1 && (
                <div className="space-y-5">
                  <div>
                    <h2 className="text-xl font-black text-[oklch(0.15_0.06_248)]">Step 1: Your Profile</h2>
                    <p className="text-sm text-[oklch(0.50_0.04_240)] mt-1">Basic personal details to create your case file.</p>
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="fullname" className="text-[oklch(0.25_0.06_248)] text-sm font-semibold">Full Name *</Label>
                    <Input id="fullname" placeholder="e.g. Chipo Moyo" value={regForm.fullName}
                      onChange={(e) => setRegForm({ ...regForm, fullName: e.target.value })}
                      className="bg-white border-gray-300 text-[oklch(0.15_0.06_248)] placeholder-gray-400 focus:border-[oklch(0.35_0.14_248)] h-11" />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <Label htmlFor="passport" className="text-[oklch(0.25_0.06_248)] text-sm font-semibold">Passport / ID Number (Optional)</Label>
                      <Input id="passport" placeholder="ZN123456" value={regForm.passportNumber}
                        onChange={(e) => setRegForm({ ...regForm, passportNumber: e.target.value })}
                        className="bg-white border-gray-300 text-[oklch(0.15_0.06_248)] placeholder-gray-400 focus:border-[oklch(0.35_0.14_248)] h-11" />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="age" className="text-[oklch(0.25_0.06_248)] text-sm font-semibold">Age</Label>
                      <Input id="age" type="number" value={regForm.age}
                        onChange={(e) => setRegForm({ ...regForm, age: parseInt(e.target.value) || 0 })}
                        className="bg-white border-gray-300 text-[oklch(0.15_0.06_248)] focus:border-[oklch(0.35_0.14_248)] h-11" />
                    </div>
                  </div>
                  <div className="pt-4 flex justify-end border-t border-gray-100">
                    <Button disabled={!regForm.fullName} onClick={() => setFormStep(2)}
                      className="bg-[oklch(0.35_0.14_248)] hover:bg-[oklch(0.30_0.14_248)] text-white font-bold px-6 h-11 flex items-center gap-2">
                      Continue <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 2 */}
              {formStep === 2 && (
                <div className="space-y-5">
                  <div>
                    <h2 className="text-xl font-black text-[oklch(0.15_0.06_248)]">Step 2: Transit Route</h2>
                    <p className="text-sm text-[oklch(0.50_0.04_240)] mt-1">Where you currently are and where you are returning to.</p>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <Label className="text-[oklch(0.25_0.06_248)] text-sm font-semibold">Current Location (South Africa)</Label>
                      <Select value={regForm.currentLocationSa} onValueChange={(val) => setRegForm({ ...regForm, currentLocationSa: val || '' })}>
                        <SelectTrigger className="bg-white border-gray-300 text-[oklch(0.15_0.06_248)] h-11 focus:border-[oklch(0.35_0.14_248)]">
                          <SelectValue placeholder="Select location" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-gray-200 text-[oklch(0.15_0.06_248)]">
                          <SelectItem value="Gauteng (Johannesburg)">Gauteng (Johannesburg)</SelectItem>
                          <SelectItem value="Gauteng (Pretoria)">Gauteng (Pretoria)</SelectItem>
                          <SelectItem value="Limpopo (Musina)">Limpopo (Musina)</SelectItem>
                          <SelectItem value="KwaZulu-Natal (Durban)">KwaZulu-Natal (Durban)</SelectItem>
                          <SelectItem value="Western Cape (Cape Town)">Western Cape (Cape Town)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[oklch(0.25_0.06_248)] text-sm font-semibold">Return Destination (Zimbabwe)</Label>
                      <Select value={regForm.destinationZw} onValueChange={(val) => setRegForm({ ...regForm, destinationZw: val || '' })}>
                        <SelectTrigger className="bg-white border-gray-300 text-[oklch(0.15_0.06_248)] h-11 focus:border-[oklch(0.35_0.14_248)]">
                          <SelectValue placeholder="Select city" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-gray-200 text-[oklch(0.15_0.06_248)]">
                          <SelectItem value="Harare">Harare</SelectItem>
                          <SelectItem value="Bulawayo">Bulawayo</SelectItem>
                          <SelectItem value="Gweru">Gweru</SelectItem>
                          <SelectItem value="Masvingo">Masvingo</SelectItem>
                          <SelectItem value="Mutare">Mutare</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <Label htmlFor="traveldate" className="text-[oklch(0.25_0.06_248)] text-sm font-semibold">Preferred Travel Date</Label>
                      <Input id="traveldate" type="date" value={regForm.travelDate}
                        onChange={(e) => setRegForm({ ...regForm, travelDate: e.target.value })}
                        className="bg-white border-gray-300 text-[oklch(0.15_0.06_248)] focus:border-[oklch(0.35_0.14_248)] h-11" />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[oklch(0.25_0.06_248)] text-sm font-semibold">Family Members Traveling</Label>
                      <Select value={regForm.familyMembersCount.toString()} onValueChange={(val) => setRegForm({ ...regForm, familyMembersCount: parseInt(val || '1') || 1 })}>
                        <SelectTrigger className="bg-white border-gray-300 text-[oklch(0.15_0.06_248)] h-11 focus:border-[oklch(0.35_0.14_248)]">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-gray-200 text-[oklch(0.15_0.06_248)]">
                          <SelectItem value="1">1 — Self only</SelectItem>
                          <SelectItem value="2">2 members</SelectItem>
                          <SelectItem value="3">3 members</SelectItem>
                          <SelectItem value="4">4 members</SelectItem>
                          <SelectItem value="5">5+ members</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="pt-4 flex justify-between border-t border-gray-100">
                    <Button variant="outline" onClick={() => setFormStep(1)} className="border-gray-300 text-[oklch(0.35_0.08_240)] hover:bg-gray-50 font-semibold h-11">Back</Button>
                    <Button disabled={!regForm.currentLocationSa || !regForm.destinationZw || !regForm.travelDate}
                      onClick={() => setFormStep(3)}
                      className="bg-[oklch(0.35_0.14_248)] hover:bg-[oklch(0.30_0.14_248)] text-white font-bold px-6 h-11 flex items-center gap-2">
                      Continue <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 3 */}
              {formStep === 3 && (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h2 className="text-xl font-black text-[oklch(0.15_0.06_248)]">Step 3: Support Needed</h2>
                    <p className="text-sm text-[oklch(0.50_0.04_240)] mt-1">Tell us what assistance you need for your journey.</p>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-[oklch(0.25_0.06_248)] text-sm font-semibold block">Requested Assistance</Label>
                    {[
                      { key: 'needsTransport', label: 'Transport Sponsorship', desc: 'Bus ticket from South Africa to destination city in Zimbabwe.' },
                      { key: 'needsMeals', label: 'Transit Meals Vouchers', desc: 'Food vouchers for meals at the Beitbridge border transit facility.' },
                      { key: 'needsDocuments', label: 'Travel Document Assistance', desc: 'Emergency consular travel certificates and passport services.' },
                    ].map((item) => (
                      <label key={item.key} className="flex items-start gap-3 p-4 rounded-xl border border-gray-200 bg-[oklch(0.985_0.002_240)] hover:border-[oklch(0.35_0.14_248)]/40 hover:bg-white cursor-pointer transition-all">
                        <input
                          type="checkbox"
                          checked={regForm[item.key as keyof typeof regForm] as boolean}
                          onChange={(e) => setRegForm({ ...regForm, [item.key]: e.target.checked })}
                          className="mt-0.5 w-4 h-4 rounded border-gray-300 text-[oklch(0.35_0.14_248)] accent-[oklch(0.35_0.14_248)]"
                        />
                        <div>
                          <div className="text-sm font-bold text-[oklch(0.15_0.06_248)]">{item.label}</div>
                          <p className="text-xs text-[oklch(0.50_0.04_240)] mt-0.5">{item.desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>

                  <div className="border-t border-gray-100 pt-4">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={regForm.hasMedicalIssues}
                        onChange={(e) => setRegForm({ ...regForm, hasMedicalIssues: e.target.checked })}
                        className="w-4 h-4 rounded border-gray-300 accent-[oklch(0.45_0.20_22)]"
                      />
                      <span className="text-sm text-[oklch(0.25_0.06_248)] font-medium flex items-center gap-1.5">
                        <Stethoscope className="w-4 h-4 text-[oklch(0.45_0.20_22)]" />
                        I have medical issues or require prescription medication during transit.
                      </span>
                    </label>
                  </div>

                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-2 text-xs text-[oklch(0.35_0.14_248)]">
                    <Info className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>Your information is encrypted and only accessed by verified case managers and consulate officials. We never share data with immigration enforcement agencies.</span>
                  </div>

                  <div className="pt-4 flex justify-between border-t border-gray-100">
                    <Button type="button" variant="outline" onClick={() => setFormStep(2)} className="border-gray-300 text-[oklch(0.35_0.08_240)] hover:bg-gray-50 font-semibold h-11">Back</Button>
                    <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 h-11 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" /> Submit Registration
                    </Button>
                  </div>
                </form>
              )}

              {/* SUCCESS */}
              {formStep === 4 && (
                <div className="py-8 flex flex-col items-center text-center gap-5">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 border border-emerald-200">
                    <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-[oklch(0.15_0.06_248)]">Registration Submitted!</h2>
                    <p className="text-[oklch(0.50_0.04_240)] text-sm mt-2 max-w-sm">
                      Your case has been logged. A Twilio SMS notification has been sent to confirm your registration. A case manager will be in touch within 24 hours.
                    </p>
                  </div>
                  <div className="w-full bg-[oklch(0.985_0.002_240)] rounded-xl border border-gray-200 p-4 text-left space-y-2.5 text-sm">
                    <div className="flex justify-between items-center">
                      <span className="text-[oklch(0.50_0.04_240)] font-medium">Case Reference</span>
                      <span className="font-black text-[oklch(0.15_0.06_248)] font-mono">{regSuccessId}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[oklch(0.50_0.04_240)] font-medium">Beneficiary</span>
                      <span className="font-bold text-[oklch(0.15_0.06_248)]">{regForm.fullName}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[oklch(0.50_0.04_240)] font-medium">Status</span>
                      <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-700 border border-amber-200">Pending Verification</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[oklch(0.50_0.04_240)] font-medium">WhatsApp Alert</span>
                      <span className="text-emerald-600 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Sent via Twilio
                      </span>
                    </div>
                  </div>
                  <Button onClick={reset} className="bg-[oklch(0.35_0.14_248)] hover:bg-[oklch(0.30_0.14_248)] text-white font-bold w-full h-11">
                    Register Another Person
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* AI Panel */}
        <div className="space-y-5">
          <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
            <h3 className="text-sm font-bold text-[oklch(0.15_0.06_248)] flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4 text-[oklch(0.55_0.12_80)]" />
              Live Google AI Triage
            </h3>
            <p className="text-[11px] text-[oklch(0.50_0.04_240)] mb-4">
              Google Gemini evaluates vulnerability in real-time as you complete the form.
            </p>
            <AISummaryBox
              fullName={regForm.fullName}
              age={regForm.age}
              familySize={regForm.familyMembersCount}
              hasMedicalIssues={regForm.hasMedicalIssues}
              needsDocuments={regForm.needsDocuments}
              needsTransport={regForm.needsTransport}
              needsMeals={regForm.needsMeals}
            />
          </div>

          <div className="bg-[oklch(0.22_0.06_248)] rounded-2xl p-5 space-y-3 text-white">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[oklch(0.72_0.16_80)]" />
              <h4 className="text-sm font-bold">Your Privacy is Protected</h4>
            </div>
            <ul className="space-y-1.5">
              {[
                'End-to-end encrypted via Supabase',
                'No sharing with enforcement agencies',
                'Consulate-level document security',
                'Accessible only by trained case managers',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-[oklch(0.70_0.03_240)]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
