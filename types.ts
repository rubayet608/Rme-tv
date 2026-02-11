
export type Gender = 'male' | 'female' | 'both';

export interface UserProfile {
  id: string;
  username: string;
  gender: Gender;
  country: string;
  avatar?: string;
}

export interface Message {
  id: string;
  sender: 'me' | 'stranger' | 'system';
  text: string;
  timestamp: Date;
}

export interface PeerState {
  isSearching: boolean;
  isConnected: boolean;
  stranger?: UserProfile;
}

export const COUNTRIES = [
  { code: 'GLOBAL', name: 'Global / Worldwide', flag: '🌍' },
  { code: 'BD', name: 'Bangladesh', flag: '🇧🇩' },
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'IN', name: 'India', flag: '🇮🇳' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵' },
  { code: 'KR', name: 'South Korea', flag: '🇰🇷' },
  { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦' },
  { code: 'AE', name: 'UAE', flag: '🇦🇪' }
];
