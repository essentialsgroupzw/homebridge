export interface Case {
  id: string;
  fullName: string;
  passportNumber: string;
  currentLocationSa: string;
  destinationZw: string;
  travelDate: string;
  familyMembersCount: number;
  vulnerabilityScore: number;
  status: 'Pending' | 'Verified' | 'Sponsored' | 'Completed';
  needs: string[];
  aiPriority: 'Low' | 'Medium' | 'High';
  aiSummary: string;
  createdAt: string;
}

export interface Donation {
  id: string;
  caseId?: string;
  donorName: string;
  amount: number;
  category: 'Transport' | 'Meals' | 'Documents' | 'General';
  createdAt: string;
}

export interface CommunicationLog {
  id: string;
  type: 'email' | 'sms' | 'whatsapp';
  recipient: string;
  subjectOrPreview: string;
  timestamp: string;
  service: 'Resend' | 'Twilio';
}

export interface ImpactMetrics {
  totalReturned: number;
  totalMeals: number;
  totalFunds: number;
  activeCases: number;
}
