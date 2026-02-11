
import React, { useState } from 'react';
import { UserProfile, Gender, COUNTRIES } from '../types';
import { Video, Globe, Users, ShieldCheck, Heart } from 'lucide-react';

interface LandingPageProps {
  onStart: (profile: UserProfile, country: string, gender: Gender) => void;
  initialUser: UserProfile | null;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStart, initialUser }) => {
  const [username, setUsername] = useState(initialUser?.username || '');
  const [gender, setGender] = useState<Gender>(initialUser?.gender || 'male');
  const [targetGender, setTargetGender] = useState<Gender>('both');
  const [targetCountry, setTargetCountry] = useState('GLOBAL');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;

    const profile: UserProfile = {
      id: Math.random().toString(36).substring(7),
      username,
      gender,
      country: 'BD', // Default current location
    };

    onStart(profile, targetCountry, targetGender);
  };

  return (
    <div className="flex-1 flex flex-col lg:flex-row items-center justify-center p-6 gap-12 max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="lg:w-1/2 space-y-8 animate-in fade-in slide-in-from-left duration-700">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-sm font-medium">
          <Globe className="w-4 h-4" />
          <span>Connect with people globally</span>
        </div>
        
        <h1 className="text-5xl lg:text-7xl font-bold tracking-tight">
          Talk to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Strangers</span> Anywhere.
        </h1>
        
        <p className="text-slate-400 text-lg leading-relaxed max-w-xl">
          GlobalConnect is the safest way to meet new people via high-quality video chat. 
          Choose your preferences, hit start, and begin your journey. 
          No registration required to start chatting.
        </p>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-400" />
            <div>
              <p className="font-semibold">Safe & Private</p>
              <p className="text-xs text-slate-500">End-to-end connectivity</p>
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-3">
            <Users className="w-8 h-8 text-blue-400" />
            <div>
              <p className="font-semibold">Live Users</p>
              <p className="text-xs text-slate-500">10k+ online now</p>
            </div>
          </div>
        </div>
      </div>

      {/* Profile/Preference Box */}
      <div className="lg:w-1/3 w-full animate-in fade-in slide-in-from-right duration-700">
        <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Your Identity</label>
            <input 
              type="text" 
              placeholder="Nickname (e.g. John)"
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">I am a</label>
              <select 
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={gender}
                onChange={(e) => setGender(e.target.value as Gender)}
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Looking for</label>
              <select 
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={targetGender}
                onChange={(e) => setTargetGender(e.target.value as Gender)}
              >
                <option value="both">Both</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Country Target</label>
            <select 
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={targetCountry}
              onChange={(e) => setTargetCountry(e.target.value)}
            >
              {COUNTRIES.map(c => (
                <option key={c.code} value={c.code}>{c.flag} {c.name}</option>
              ))}
            </select>
          </div>

          <button 
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 py-4 rounded-xl font-bold text-lg shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            <Video className="w-6 h-6" />
            Start Video Chat
          </button>

          <p className="text-center text-xs text-slate-500">
            By clicking start, you agree to our Terms of Service. <br/>
            Please be respectful to other users.
          </p>
        </form>
      </div>
    </div>
  );
};
