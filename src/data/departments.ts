import type { Department } from '../types';

export const departments: Department[] = [
  { id: 'medicine', name: 'Internal Medicine', nameBn: 'মেডিসিন', icon: 'stethoscope', description: 'General health issues, fever, infections, chronic diseases' },
  { id: 'cardiology', name: 'Cardiology', nameBn: 'হৃদরোগ', icon: 'heart-pulse', description: 'Heart and cardiovascular problems' },
  { id: 'pulmonology', name: 'Pulmonology', nameBn: 'বক্ষব্যাধি', icon: 'wind', description: 'Lung and respiratory issues' },
  { id: 'gastroenterology', name: 'Gastroenterology', nameBn: 'পরিপাকতন্ত্র', icon: 'pill', description: 'Digestive system problems' },
  { id: 'orthopedics', name: 'Orthopedics', nameBn: 'অর্থোপেডিক্স', icon: 'bone', description: 'Bone, joint, and muscle issues' },
  { id: 'neurology', name: 'Neurology', nameBn: 'স্নায়ুরোগ', icon: 'brain', description: 'Brain and nervous system disorders' },
  { id: 'dermatology', name: 'Dermatology', nameBn: 'চর্মরোগ', icon: 'droplets', description: 'Skin conditions and diseases' },
  { id: 'ent', name: 'ENT (Ear, Nose, Throat)', nameBn: 'নাক-কান-গলা', icon: 'ear', description: 'Ear, nose, and throat issues' },
  { id: 'urology', name: 'Urology', nameBn: 'মূত্ররোগ', icon: 'droplet', description: 'Urinary tract and kidney issues' },
  { id: 'ophthalmology', name: 'Ophthalmology', nameBn: 'চক্ষু', icon: 'eye', description: 'Eye problems and vision issues' },
  { id: 'psychiatry', name: 'Psychiatry', nameBn: 'মানসিক স্বাস্থ্য', icon: 'sparkles', description: 'Mental health and psychological issues' },
  { id: 'dental', name: 'Dental Surgery', nameBn: 'দন্তচিকিৎসা', icon: 'smile', description: 'Teeth and oral health' },
  { id: 'emergency', name: 'Emergency Medicine', nameBn: 'জরুরি বিভাগ', icon: 'alert-triangle', description: 'Life-threatening emergencies' },
  { id: 'general-surgery', name: 'General Surgery', nameBn: 'সার্জারি', icon: 'scissors', description: 'Surgical evaluation and procedures' },
];

// Maps symptom IDs to department IDs (ranked by relevance)
export const symptomDepartmentMap: Record<string, string[]> = {
  // Head & Neurological
  'headache': ['neurology', 'medicine', 'ent'],
  'dizziness': ['neurology', 'medicine', 'ent'],
  'fainting': ['emergency', 'neurology', 'cardiology'],
  'seizure': ['emergency', 'neurology'],
  'blurred-vision': ['ophthalmology', 'neurology'],
  'memory-loss': ['neurology', 'psychiatry'],

  // Chest & Heart
  'chest-pain': ['emergency', 'cardiology', 'pulmonology'],
  'palpitations': ['cardiology', 'medicine'],
  'breathing-difficulty': ['emergency', 'pulmonology', 'cardiology'],
  'cough': ['pulmonology', 'medicine', 'ent'],
  'wheezing': ['pulmonology', 'medicine'],

  // Abdomen & Digestive
  'stomach-pain': ['gastroenterology', 'medicine', 'general-surgery'],
  'nausea': ['gastroenterology', 'medicine'],
  'diarrhea': ['gastroenterology', 'medicine'],
  'constipation': ['gastroenterology', 'medicine'],
  'bloating': ['gastroenterology', 'medicine'],
  'blood-stool': ['gastroenterology', 'general-surgery'],
  'appetite-loss': ['gastroenterology', 'medicine'],

  // Musculoskeletal
  'back-pain': ['orthopedics', 'neurology', 'medicine'],
  'joint-pain': ['orthopedics', 'medicine'],
  'muscle-pain': ['orthopedics', 'medicine'],
  'swelling': ['orthopedics', 'medicine'],
  'numbness': ['neurology', 'orthopedics'],

  // Skin
  'rash': ['dermatology', 'medicine'],
  'itching': ['dermatology', 'medicine'],
  'wound': ['general-surgery', 'dermatology'],
  'burn': ['general-surgery', 'dermatology'],

  // ENT
  'sore-throat': ['ent', 'medicine'],
  'ear-pain': ['ent'],
  'nasal-congestion': ['ent', 'medicine'],
  'nosebleed': ['ent', 'medicine'],

  // Urinary
  'painful-urination': ['urology', 'medicine'],
  'frequent-urination': ['urology', 'medicine'],
  'blood-urine': ['urology', 'medicine'],

  // General
  'fever': ['medicine', 'pulmonology'],
  'fatigue': ['medicine', 'psychiatry'],
  'weight-loss': ['medicine', 'gastroenterology'],
  'night-sweats': ['medicine', 'pulmonology'],
  'heavy-bleeding': ['emergency', 'general-surgery'],

  // Mental Health
  'anxiety': ['psychiatry'],
  'depression': ['psychiatry'],
  'insomnia': ['psychiatry', 'neurology'],

  // Eye
  'eye-pain': ['ophthalmology'],
  'eye-redness': ['ophthalmology'],
  'vision-loss': ['emergency', 'ophthalmology'],

  // Dental
  'toothache': ['dental'],
  'gum-bleeding': ['dental'],
};
