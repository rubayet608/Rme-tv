
export type Gender = 'male' | 'female' | 'both';

export interface UserProfile {
  id: string;
  username: string;
  gender: Gender;
  age: number;
  country: string;
  language: string;
}

export interface Message {
  id: string;
  sender: 'me' | 'stranger' | 'system';
  text: string;
  timestamp: Date;
}

export type SearchStatus = 'idle' | 'searching' | 'connecting' | 'connected' | 'no_users' | 'error';

export const COUNTRIES = [
  { code: 'GLOBAL', name: 'Global / Worldwide', flag: '🌍' },
  { code: 'BD', name: 'Bangladesh', flag: '🇧🇩' },
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'IN', name: 'India', flag: '🇮🇳' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦' },
  { code: 'AE', name: 'UAE', flag: '🇦🇪' }
];

export const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'bn', name: 'Bengali' },
  { code: 'hi', name: 'Hindi' },
  { code: 'es', name: 'Spanish' },
  { code: 'ar', name: 'Arabic' }
];
