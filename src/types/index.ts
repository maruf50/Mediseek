// ── Core Types for MediSeek MVP ──

export type UrgencyLevel = 'low' | 'medium' | 'high';
export type Severity = 'mild' | 'moderate' | 'severe';
export type Duration = 'hours' | 'days' | 'weeks' | 'months';
export type UserRole = 'user' | 'provider' | 'admin';
export type SessionStatus = 'pending' | 'active' | 'completed' | 'cancelled';
export type PaymentMethod = 'bkash' | 'nagad';
export type TransactionType = 'recharge' | 'deduction' | 'earning';

export interface Symptom {
  id: string;
  name: string;
  nameBn: string; // Bengali name
  category: string;
  isRedFlag?: boolean;
  redFlagCondition?: Severity; // severity threshold for red flag
}

export interface Department {
  id: string;
  name: string;
  nameBn: string;
  icon: string; // lucide icon name
  description: string;
}

export interface TriageInput {
  symptoms: string[]; // symptom IDs
  duration: Duration;
  severity: Severity;
}

export interface TriageResult {
  departments: Department[];
  urgencyLevel: UrgencyLevel;
  redFlag: boolean;
  redFlagMessage?: string;
  timestamp: number;
  input: TriageInput;
}

export interface User {
  id: string;
  phone: string;
  name?: string;
  role: UserRole;
  walletBalance: number;
  createdAt: number;
}

export interface Provider {
  id: string;
  phone: string;
  name: string;
  isOnline: boolean;
  rating: number;
  totalSessions: number;
  totalEarnings: number;
  createdAt: number;
}

export interface Session {
  id: string;
  userId: string;
  providerId: string;
  startTime: number;
  endTime?: number;
  duration?: number; // in seconds
  cost?: number;
  status: SessionStatus;
  triageResult: TriageResult;
  summary?: SessionSummary;
}

export interface SessionSummary {
  recommendedSpecialist: string;
  urgencyLevel: UrgencyLevel;
  suggestedFacility: string;
  notes?: string;
}

export interface Transaction {
  id: string;
  userId: string;
  amount: number;
  type: TransactionType;
  method?: PaymentMethod;
  sessionId?: string;
  timestamp: number;
}

export interface Rating {
  id: string;
  sessionId: string;
  userId: string;
  providerId: string;
  score: number; // 1-5
  feedback?: string;
  timestamp: number;
}
