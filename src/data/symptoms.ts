import type { Symptom } from '../types';

export const symptoms: Symptom[] = [
  // ── Head & Neurological ──
  { id: 'headache', name: 'Headache', nameBn: 'মাথাব্যথা', category: 'Head' },
  { id: 'dizziness', name: 'Dizziness', nameBn: 'মাথা ঘোরা', category: 'Head' },
  { id: 'fainting', name: 'Fainting / Unconsciousness', nameBn: 'অজ্ঞান হওয়া', category: 'Head', isRedFlag: true, redFlagCondition: 'mild' },
  { id: 'seizure', name: 'Seizure / Convulsions', nameBn: 'খিঁচুনি', category: 'Head', isRedFlag: true, redFlagCondition: 'mild' },
  { id: 'blurred-vision', name: 'Blurred Vision', nameBn: 'ঝাপসা দেখা', category: 'Head' },
  { id: 'memory-loss', name: 'Memory Problems', nameBn: 'স্মৃতি সমস্যা', category: 'Head' },

  // ── Chest & Heart ──
  { id: 'chest-pain', name: 'Chest Pain', nameBn: 'বুকে ব্যথা', category: 'Chest', isRedFlag: true, redFlagCondition: 'severe' },
  { id: 'palpitations', name: 'Heart Palpitations', nameBn: 'বুক ধড়ফড়', category: 'Chest' },
  { id: 'breathing-difficulty', name: 'Breathing Difficulty', nameBn: 'শ্বাসকষ্ট', category: 'Chest', isRedFlag: true, redFlagCondition: 'moderate' },
  { id: 'cough', name: 'Cough', nameBn: 'কাশি', category: 'Chest' },
  { id: 'wheezing', name: 'Wheezing', nameBn: 'শ্বাসে শব্দ', category: 'Chest' },

  // ── Abdomen & Digestive ──
  { id: 'stomach-pain', name: 'Stomach Pain', nameBn: 'পেটে ব্যথা', category: 'Abdomen' },
  { id: 'nausea', name: 'Nausea / Vomiting', nameBn: 'বমি বমি ভাব', category: 'Abdomen' },
  { id: 'diarrhea', name: 'Diarrhea', nameBn: 'ডায়রিয়া', category: 'Abdomen' },
  { id: 'constipation', name: 'Constipation', nameBn: 'কোষ্ঠকাঠিন্য', category: 'Abdomen' },
  { id: 'bloating', name: 'Bloating / Gas', nameBn: 'পেট ফোলা / গ্যাস', category: 'Abdomen' },
  { id: 'blood-stool', name: 'Blood in Stool', nameBn: 'পায়খানায় রক্ত', category: 'Abdomen', isRedFlag: true, redFlagCondition: 'moderate' },
  { id: 'appetite-loss', name: 'Loss of Appetite', nameBn: 'ক্ষুধা কমে যাওয়া', category: 'Abdomen' },

  // ── Musculoskeletal ──
  { id: 'back-pain', name: 'Back Pain', nameBn: 'পিঠে ব্যথা', category: 'Musculoskeletal' },
  { id: 'joint-pain', name: 'Joint Pain', nameBn: 'গিঁটে ব্যথা', category: 'Musculoskeletal' },
  { id: 'muscle-pain', name: 'Muscle Pain', nameBn: 'মাংসপেশিতে ব্যথা', category: 'Musculoskeletal' },
  { id: 'swelling', name: 'Swelling', nameBn: 'ফোলা', category: 'Musculoskeletal' },
  { id: 'numbness', name: 'Numbness / Tingling', nameBn: 'অবশ / ঝিনঝিন', category: 'Musculoskeletal' },

  // ── Skin ──
  { id: 'rash', name: 'Skin Rash', nameBn: 'ত্বকে ফুসকুড়ি', category: 'Skin' },
  { id: 'itching', name: 'Itching', nameBn: 'চুলকানি', category: 'Skin' },
  { id: 'wound', name: 'Wound / Injury', nameBn: 'ক্ষত / আঘাত', category: 'Skin' },
  { id: 'burn', name: 'Burn', nameBn: 'পোড়া', category: 'Skin' },

  // ── ENT (Ear, Nose, Throat) ──
  { id: 'sore-throat', name: 'Sore Throat', nameBn: 'গলা ব্যথা', category: 'ENT' },
  { id: 'ear-pain', name: 'Ear Pain', nameBn: 'কানে ব্যথা', category: 'ENT' },
  { id: 'nasal-congestion', name: 'Nasal Congestion', nameBn: 'নাক বন্ধ', category: 'ENT' },
  { id: 'nosebleed', name: 'Nosebleed', nameBn: 'নাক দিয়ে রক্ত পড়া', category: 'ENT' },

  // ── Urinary ──
  { id: 'painful-urination', name: 'Painful Urination', nameBn: 'প্রস্রাবে জ্বালা', category: 'Urinary' },
  { id: 'frequent-urination', name: 'Frequent Urination', nameBn: 'ঘন ঘন প্রস্রাব', category: 'Urinary' },
  { id: 'blood-urine', name: 'Blood in Urine', nameBn: 'প্রস্রাবে রক্ত', category: 'Urinary', isRedFlag: true, redFlagCondition: 'moderate' },

  // ── General / Systemic ──
  { id: 'fever', name: 'Fever', nameBn: 'জ্বর', category: 'General' },
  { id: 'fatigue', name: 'Fatigue / Weakness', nameBn: 'ক্লান্তি / দুর্বলতা', category: 'General' },
  { id: 'weight-loss', name: 'Unexplained Weight Loss', nameBn: 'অকারণ ওজন কমা', category: 'General' },
  { id: 'night-sweats', name: 'Night Sweats', nameBn: 'রাতে ঘাম', category: 'General' },
  { id: 'heavy-bleeding', name: 'Heavy Bleeding', nameBn: 'অতিরিক্ত রক্তপাত', category: 'General', isRedFlag: true, redFlagCondition: 'mild' },

  // ── Mental Health ──
  { id: 'anxiety', name: 'Anxiety', nameBn: 'উদ্বেগ', category: 'Mental Health' },
  { id: 'depression', name: 'Depression / Sadness', nameBn: 'বিষণ্নতা', category: 'Mental Health' },
  { id: 'insomnia', name: 'Insomnia / Sleep Problems', nameBn: 'ঘুমের সমস্যা', category: 'Mental Health' },

  // ── Eye ──
  { id: 'eye-pain', name: 'Eye Pain', nameBn: 'চোখে ব্যথা', category: 'Eye' },
  { id: 'eye-redness', name: 'Eye Redness', nameBn: 'চোখ লাল', category: 'Eye' },
  { id: 'vision-loss', name: 'Sudden Vision Loss', nameBn: 'হঠাৎ দৃষ্টি হারানো', category: 'Eye', isRedFlag: true, redFlagCondition: 'mild' },

  // ── Dental ──
  { id: 'toothache', name: 'Toothache', nameBn: 'দাঁতে ব্যথা', category: 'Dental' },
  { id: 'gum-bleeding', name: 'Gum Bleeding', nameBn: 'মাড়ি থেকে রক্ত', category: 'Dental' },
];

export const symptomCategories = [...new Set(symptoms.map(s => s.category))];
