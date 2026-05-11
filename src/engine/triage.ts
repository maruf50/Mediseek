import type { TriageInput, TriageResult, UrgencyLevel, Department } from '../types';
import { symptoms as symptomList } from '../data/symptoms';
import { departments, symptomDepartmentMap } from '../data/departments';

/**
 * Red-flag emergency messages
 */
const RED_FLAG_MESSAGES: Record<string, string> = {
  'chest-pain': '⚠️ তীব্র বুকে ব্যথা জরুরি অবস্থা হতে পারে।\nGo to the nearest hospital emergency immediately!',
  'fainting': '⚠️ অজ্ঞান হওয়া একটি জরুরি অবস্থা।\nSeek emergency medical attention immediately!',
  'seizure': '⚠️ খিঁচুনি একটি জরুরি অবস্থা।\nCall emergency services or go to the nearest hospital!',
  'heavy-bleeding': '⚠️ অতিরিক্ত রক্তপাত জরুরি চিকিৎসা প্রয়োজন।\nApply pressure and go to the nearest hospital immediately!',
  'breathing-difficulty': '⚠️ তীব্র শ্বাসকষ্ট জরুরি অবস্থা।\nSeek emergency care immediately!',
  'vision-loss': '⚠️ হঠাৎ দৃষ্টি হারানো জরুরি অবস্থা।\nGo to the nearest eye hospital or emergency room!',
  'blood-stool': '⚠️ পায়খানায় রক্ত একটি গুরুত্বপূর্ণ লক্ষণ।\nSee a doctor urgently!',
  'blood-urine': '⚠️ প্রস্রাবে রক্ত একটি গুরুত্বপূর্ণ লক্ষণ।\nSee a doctor urgently!',
};

/**
 * Checks if any selected symptom triggers a red flag given the severity
 */
function checkRedFlags(selectedSymptomIds: string[], severity: string): { isRedFlag: boolean; message: string } {
  for (const id of selectedSymptomIds) {
    const symptom = symptomList.find(s => s.id === id);
    if (!symptom?.isRedFlag) continue;

    const severityOrder = ['mild', 'moderate', 'severe'];
    const userSeverityIndex = severityOrder.indexOf(severity);
    const thresholdIndex = severityOrder.indexOf(symptom.redFlagCondition || 'severe');

    if (userSeverityIndex >= thresholdIndex) {
      return {
        isRedFlag: true,
        message: RED_FLAG_MESSAGES[id] || '⚠️ This is a potentially serious condition. Please seek emergency medical attention immediately!',
      };
    }
  }
  return { isRedFlag: false, message: '' };
}

/**
 * Calculate urgency level based on symptoms, duration, and severity
 */
function calculateUrgency(selectedSymptomIds: string[], duration: string, severity: string): UrgencyLevel {
  let score = 0;

  // Severity contributes most
  if (severity === 'severe') score += 3;
  else if (severity === 'moderate') score += 2;
  else score += 1;

  // Duration factor — longer = potentially more concerning
  if (duration === 'months') score += 2;
  else if (duration === 'weeks') score += 1.5;
  else if (duration === 'days') score += 1;
  else score += 0.5;

  // Multiple symptoms increase urgency
  if (selectedSymptomIds.length >= 4) score += 2;
  else if (selectedSymptomIds.length >= 2) score += 1;

  // Red flag symptoms always bump urgency
  const hasRedFlag = selectedSymptomIds.some(id => {
    const s = symptomList.find(sym => sym.id === id);
    return s?.isRedFlag;
  });
  if (hasRedFlag) score += 2;

  if (score >= 7) return 'high';
  if (score >= 4) return 'medium';
  return 'low';
}

/**
 * Rank departments based on symptom matches
 */
function rankDepartments(selectedSymptomIds: string[]): Department[] {
  const deptScores: Record<string, number> = {};

  for (const symptomId of selectedSymptomIds) {
    const deptIds = symptomDepartmentMap[symptomId] || [];
    deptIds.forEach((deptId, index) => {
      // Higher rank (lower index) = more points
      const points = deptIds.length - index;
      deptScores[deptId] = (deptScores[deptId] || 0) + points;
    });
  }

  // Sort by score descending
  const rankedDeptIds = Object.entries(deptScores)
    .sort(([, a], [, b]) => b - a)
    .map(([id]) => id);

  // Return top 3 departments
  return rankedDeptIds
    .slice(0, 3)
    .map(id => departments.find(d => d.id === id)!)
    .filter(Boolean);
}

/**
 * Main triage function
 */
export function runTriage(input: TriageInput): TriageResult {
  const { symptoms: selectedIds, duration, severity } = input;

  // 1. Check red flags first
  const redFlagCheck = checkRedFlags(selectedIds, severity);

  // 2. Calculate urgency
  const urgencyLevel = redFlagCheck.isRedFlag ? 'high' : calculateUrgency(selectedIds, duration, severity);

  // 3. Rank departments
  const rankedDepartments = rankDepartments(selectedIds);

  return {
    departments: rankedDepartments,
    urgencyLevel,
    redFlag: redFlagCheck.isRedFlag,
    redFlagMessage: redFlagCheck.message || undefined,
    timestamp: Date.now(),
    input,
  };
}
