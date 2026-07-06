'use client';

import { useState, useEffect } from 'react';
import { Case, Donation, CommunicationLog, ImpactMetrics } from '@/lib/types';

// Helper to generate IDs
const generateId = (prefix: string) => `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;

// Seed Cases
const initialCases: Case[] = [
  {
    id: 'ZW-3042',
    fullName: 'Chipo Moyo',
    passportNumber: 'ZN*****84',
    currentLocationSa: 'Gauteng (Johannesburg)',
    destinationZw: 'Bulawayo',
    travelDate: '2026-07-20',
    familyMembersCount: 3, // Self + 2 kids
    vulnerabilityScore: 88,
    status: 'Pending',
    needs: ['Transport', 'Meals'],
    aiPriority: 'High',
    aiSummary: 'Applicant is a mother traveling with two minor children (ages 3 and 5) from Johannesburg. Reports loss of livelihood and lacks funds for transportation. Risk of food insecurity and shelter instability at Beitbridge border crossing is high. Recommended for priority transport verification.',
    createdAt: '2026-07-04T10:15:30Z'
  },
  {
    id: 'ZW-7891',
    fullName: 'Tendai Ndlovu',
    passportNumber: 'ZN*****12',
    currentLocationSa: 'Limpopo (Musina)',
    destinationZw: 'Gweru',
    travelDate: '2026-07-15',
    familyMembersCount: 1,
    vulnerabilityScore: 72,
    status: 'Verified',
    needs: ['Transport', 'Meals', 'Documents'],
    aiPriority: 'High',
    aiSummary: 'Elderly applicant (62 years old) traveling alone. Currently at a temporary shelter in Musina. Lacks current travel documents and has chronic hypertension requiring medication supply. Needs urgent coordination with healthcare partners for transit-safe medical clearance.',
    createdAt: '2026-07-05T08:22:15Z'
  },
  {
    id: 'ZW-1245',
    fullName: 'Rufaro Chimunya',
    passportNumber: 'ZN*****90',
    currentLocationSa: 'KwaZulu-Natal (Durban)',
    destinationZw: 'Harare',
    travelDate: '2026-08-01',
    familyMembersCount: 1,
    vulnerabilityScore: 45,
    status: 'Sponsored',
    needs: ['Transport', 'Documents'],
    aiPriority: 'Medium',
    aiSummary: 'Single male returnee seeking voluntary repatriation to Harare. Documentation needs verification by the consulate. Health status normal. Work history in SA hospitality sector, returning due to visa expiration. Has small luggage. Priority: Medium.',
    createdAt: '2026-07-03T14:40:00Z'
  },
  {
    id: 'ZW-5621',
    fullName: 'Farai Sibanda',
    passportNumber: 'ZN*****45',
    currentLocationSa: 'Western Cape (Cape Town)',
    destinationZw: 'Masvingo',
    travelDate: '2026-07-18',
    familyMembersCount: 2, // Self + spouse
    vulnerabilityScore: 35,
    status: 'Completed',
    needs: ['Meals'],
    aiPriority: 'Low',
    aiSummary: 'Two adults returning to Masvingo. Requesting transit food voucher support only. Transport is self-funded. Low vulnerability profile. Safe to route via standard commercial channels.',
    createdAt: '2026-06-28T09:00:00Z'
  }
];

// Seed Donations
const initialDonations: Donation[] = [
  {
    id: 'TXN-405',
    caseId: 'ZW-5621',
    donorName: 'Anonymous Donor',
    amount: 50,
    category: 'Meals',
    createdAt: '2026-06-29T12:00:00Z'
  },
  {
    id: 'TXN-902',
    donorName: 'Sarah Jenkins',
    amount: 250,
    category: 'General',
    createdAt: '2026-07-01T15:30:00Z'
  },
  {
    id: 'TXN-112',
    caseId: 'ZW-1245',
    donorName: 'Global Grace Foundation',
    amount: 180,
    category: 'Transport',
    createdAt: '2026-07-04T16:20:00Z'
  }
];

// Seed Logs
const initialLogs: CommunicationLog[] = [
  {
    id: 'LOG-101',
    type: 'whatsapp',
    recipient: '+27 71 *** 4892 (Chipo Moyo)',
    subjectOrPreview: 'HomeBridge: Application received! Reference ZW-3042. A case manager will review your details.',
    timestamp: '2026-07-04T10:16:00Z',
    service: 'Twilio'
  },
  {
    id: 'LOG-102',
    type: 'sms',
    recipient: '+27 82 *** 5521 (Tendai Ndlovu)',
    subjectOrPreview: 'HomeBridge: Verification complete. Your case ZW-7891 is listed for sponsorship support.',
    timestamp: '2026-07-05T09:00:00Z',
    service: 'Twilio'
  },
  {
    id: 'LOG-103',
    type: 'email',
    recipient: 'sponsor-relations@homebridge.org',
    subjectOrPreview: 'Verified Case Alert: ZW-7891 (Tendai Ndlovu - High Priority) listed for funding.',
    timestamp: '2026-07-05T09:00:15Z',
    service: 'Resend'
  },
  {
    id: 'LOG-104',
    type: 'email',
    recipient: 'sjenkins@example.com',
    subjectOrPreview: 'HomeBridge Receipt: Thank you for your general donation of $250.00 (TXN-902).',
    timestamp: '2026-07-01T15:30:30Z',
    service: 'Resend'
  }
];

// Seed Metrics
const initialMetrics: ImpactMetrics = {
  totalReturned: 148,
  totalMeals: 924,
  totalFunds: 12450,
  activeCases: 3
};

export function useSupabaseDb() {
  const [cases, setCases] = useState<Case[]>([]);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [communicationLogs, setCommunicationLogs] = useState<CommunicationLog[]>([]);
  const [metrics, setMetrics] = useState<ImpactMetrics>(initialMetrics);

  // Load from LocalStorage or seed on mount
  useEffect(() => {
    const localCases = localStorage.getItem('hb_cases');
    const localDonations = localStorage.getItem('hb_donations');
    const localLogs = localStorage.getItem('hb_logs');
    const localMetrics = localStorage.getItem('hb_metrics');

    if (localCases) setCases(JSON.parse(localCases));
    else {
      setCases(initialCases);
      localStorage.setItem('hb_cases', JSON.stringify(initialCases));
    }

    if (localDonations) setDonations(JSON.parse(localDonations));
    else {
      setDonations(initialDonations);
      localStorage.setItem('hb_donations', JSON.stringify(initialDonations));
    }

    if (localLogs) setCommunicationLogs(JSON.parse(localLogs));
    else {
      setCommunicationLogs(initialLogs);
      localStorage.setItem('hb_logs', JSON.stringify(initialLogs));
    }

    if (localMetrics) setMetrics(JSON.parse(localMetrics));
    else {
      setMetrics(initialMetrics);
      localStorage.setItem('hb_metrics', JSON.stringify(initialMetrics));
    }
  }, []);

  // Sync to LocalStorage helper
  const syncDb = (
    updatedCases: Case[],
    updatedDonations: Donation[],
    updatedLogs: CommunicationLog[],
    updatedMetrics: ImpactMetrics
  ) => {
    setCases(updatedCases);
    setDonations(updatedDonations);
    setCommunicationLogs(updatedLogs);
    setMetrics(updatedMetrics);

    localStorage.setItem('hb_cases', JSON.stringify(updatedCases));
    localStorage.setItem('hb_donations', JSON.stringify(updatedDonations));
    localStorage.setItem('hb_logs', JSON.stringify(updatedLogs));
    localStorage.setItem('hb_metrics', JSON.stringify(updatedMetrics));
  };

  // 1. Add Case (Beneficiary Registration)
  const addCase = (newCaseData: Omit<Case, 'id' | 'status' | 'createdAt'>) => {
    const id = generateId('ZW');
    const newCase: Case = {
      ...newCaseData,
      id,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };

    const updatedCases = [newCase, ...cases];

    // Trigger Twilio notification log
    const twilioLog: CommunicationLog = {
      id: generateId('LOG'),
      type: 'whatsapp',
      recipient: `+27 (SMS/WhatsApp) - ${newCase.fullName}`,
      subjectOrPreview: `HomeBridge: Registration successful! Ref: ${id}. AI triage is analyzing your application.`,
      timestamp: new Date().toISOString(),
      service: 'Twilio'
    };
    const updatedLogs = [twilioLog, ...communicationLogs];

    const updatedMetrics = {
      ...metrics,
      activeCases: metrics.activeCases + 1
    };

    syncDb(updatedCases, donations, updatedLogs, updatedMetrics);
    return id;
  };

  // 2. Verify Case (Case Manager Action)
  const verifyCase = (caseId: string) => {
    const targetCase = cases.find(c => c.id === caseId);
    if (!targetCase) return;

    const updatedCases = cases.map(c => {
      if (c.id === caseId) {
        return { ...c, status: 'Verified' as const };
      }
      return c;
    });

    // Resend email to caseworkers & Twilio message to beneficiary
    const twilioLog: CommunicationLog = {
      id: generateId('LOG'),
      type: 'sms',
      recipient: `+27 (SMS) - ${targetCase.fullName}`,
      subjectOrPreview: `HomeBridge: Your case ${caseId} is verified! It is now listed for donor sponsorship.`,
      timestamp: new Date().toISOString(),
      service: 'Twilio'
    };

    const resendLog: CommunicationLog = {
      id: generateId('LOG'),
      type: 'email',
      recipient: 'case-managers@homebridge.org',
      subjectOrPreview: `Consulate/AI Match: Case ${caseId} (${targetCase.fullName}) has been approved & listed.`,
      timestamp: new Date().toISOString(),
      service: 'Resend'
    };

    const updatedLogs = [resendLog, twilioLog, ...communicationLogs];
    syncDb(updatedCases, donations, updatedLogs, metrics);
  };

  // 3. Mark Completed (Case Manager Action - Journey finished)
  const completeCase = (caseId: string) => {
    const targetCase = cases.find(c => c.id === caseId);
    if (!targetCase) return;

    const updatedCases = cases.map(c => {
      if (c.id === caseId) {
        return { ...c, status: 'Completed' as const };
      }
      return c;
    });

    // Twilio SMS: Reintegration info
    const twilioLog: CommunicationLog = {
      id: generateId('LOG'),
      type: 'whatsapp',
      recipient: `+263 (WhatsApp ZW) - ${targetCase.fullName}`,
      subjectOrPreview: `HomeBridge: Welcome home! Access your local reintegration center & support networks via this link.`,
      timestamp: new Date().toISOString(),
      service: 'Twilio'
    };

    const updatedLogs = [twilioLog, ...communicationLogs];
    const updatedMetrics = {
      ...metrics,
      totalReturned: metrics.totalReturned + targetCase.familyMembersCount,
      totalMeals: metrics.totalMeals + (targetCase.needs.includes('Meals') ? targetCase.familyMembersCount * 3 : 0),
      activeCases: Math.max(0, metrics.activeCases - 1)
    };

    syncDb(updatedCases, donations, updatedLogs, updatedMetrics);
  };

  // 4. Add Donation (Stripe Checkout Integration)
  const addDonation = (donorName: string, amount: number, category: Donation['category'], caseId?: string) => {
    const id = generateId('TXN');
    const newDonation: Donation = {
      id,
      caseId,
      donorName: donorName || 'Anonymous Donor',
      amount,
      category,
      createdAt: new Date().toISOString()
    };

    const updatedDonations = [newDonation, ...donations];

    // If direct sponsorship, check if case exists and update its status
    let updatedCases = [...cases];
    let beneficiaryName = 'General Fund';
    if (caseId) {
      const targetCase = cases.find(c => c.id === caseId);
      if (targetCase) {
        beneficiaryName = targetCase.fullName;
        updatedCases = cases.map(c => {
          if (c.id === caseId) {
            return { ...c, status: 'Sponsored' as const };
          }
          return c;
        });

        // Twilio SMS to beneficiary
        const twilioLog: CommunicationLog = {
          id: generateId('LOG'),
          type: 'sms',
          recipient: `+27 (SMS) - ${targetCase.fullName}`,
          subjectOrPreview: `HomeBridge: Great news! Your journey has been sponsored. A case officer will coordinate tickets.`,
          timestamp: new Date().toISOString(),
          service: 'Twilio'
        };
        communicationLogs.unshift(twilioLog);
      }
    }

    // Resend Email receipt to donor
    const resendLog: CommunicationLog = {
      id: generateId('LOG'),
      type: 'email',
      recipient: donorName ? `${donorName.toLowerCase().replace(/\s/g, '')}@example.com` : 'donor@example.com',
      subjectOrPreview: `HomeBridge Receipt: Thank you for sponsoring ${category} ($${amount.toFixed(2)}) for ${beneficiaryName}.`,
      timestamp: new Date().toISOString(),
      service: 'Resend'
    };

    const updatedLogs = [resendLog, ...communicationLogs];
    const updatedMetrics = {
      ...metrics,
      totalFunds: metrics.totalFunds + amount,
      totalMeals: metrics.totalMeals + (category === 'Meals' ? Math.floor(amount / 5) : 0) // $5 per meal estimate
    };

    syncDb(updatedCases, updatedDonations, updatedLogs, updatedMetrics);
  };

  return {
    cases,
    donations,
    communicationLogs,
    metrics,
    addCase,
    verifyCase,
    completeCase,
    addDonation
  };
}
