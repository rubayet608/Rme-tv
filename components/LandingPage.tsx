
import React, { useState, useEffect } from 'react';
import { UserProfile, Gender, COUNTRIES, LANGUAGES } from '../types';
import { Video, Globe, ShieldCheck, Zap, Languages, Calendar } from 'lucide-react';

interface LandingPageProps {
  onStart: (profile: UserProfile, country: string, gender: Gender) => void;
  initialUser: UserProfile | null;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStart, initialUser }) => {
  const [username, setUsername] = useState(initialUser?.username || '');
  const [gender, setGender] = useState<Gender>(initialUser?.gender || 'male');
  const [birthDate, setBirthDate] = useState<string>('');
  const [language, setLanguage] = useState(initialUser?.language || 'en');
  const [targetGender, setTargetGender] = useState<Gender>('both');
  const [targetCountry, setTargetCountry] = useState('GLOBAL');
  const [totalOnline, setTotalOnline] = useState(8420);

  useEffect(() => {
    const interval = setInterval(() => {
      setTotalOnline(prev => prev + Math.floor(Math.random() * 15) - 7);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const calculateAge = (dob: string) => {
    if (!dob) return 0;
    const birthDate = new Date(dob);
    const difference = Date.now() - birthDate.getTime();
    const ageDate = new Date(difference);
    return Math.abs(ageDate.getUTCFullYear() - 1970);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const age = calculateAge(birthDate);

    if (!username.trim()) {
      alert("Please enter a nickname.");
      return;
    }

    if (age < 18) {
      alert("Safety First: You must be at least 18 years old to use GlobalConnect.");
      return;
    }

    const profile: UserProfile = {
      id: Math.random().toString(36).substring(7),
      username,
      gender,
      age,
      country: 'BD',
      language,
    };

    onStart(profile, targetCountry, targetGender);
  };

  return (
    <div className="flex-1 flex flex-col lg:flex-row items-center justify-center p-6 gap-12 max-w-7xl mx-auto">
      <div className="lg:w-1/2 space-y-8 animate-in fade-in slide-in-from-left duration-700">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-sm font-bold">
          <Zap className="w-4 h-4 animate-pulse" />
          <span>{totalOnline.toLocaleString()} Global Users Online</span>
        </div>
        
        <h1 className="text-6xl lg:text-8xl font-black tracking-tighter leading-none">
          REAL <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-emerald-500">PEOPLE.</span> <br/>
          LIVE TALK.
        </h1>
        
        <p className="text-slate-400 text-xl leading-relaxed max-w-lg">
          Connect with verified strangers instantly. No registration, just talk. 
          The safest video social platform for everyone.
        </p>

        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-900 rounded-full border border-slate-800">
            <ShieldCheck className="w-5 h-5 text-blue-400" />
            <span className="text-sm font-medium">100% Secure</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-900 rounded-full border border-slate-800">
            <Globe className="w-5 h-5 text-emerald-400" />
            <span className="text-sm font-medium">Global Network</span>
          </div>
        </div>
      </div>

      <div className="lg:w-[400px] w-full animate-in fade-in slide-in-from-right duration-700">
        <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 rounded-[2.5rem] p-8 shadow-2xl space-y-5 relative overflow-hidden">
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Account Nickname</label>
            <input 
              type="text" 
              placeholder="What should we call you?"
              className="w-full bg-slate-950 border border-slate-700 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-white font-bold"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Your Gender</label>
              <select 
                className="w-full bg-slate-950 border border-slate-700 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                value={gender}
                onChange={(e) => setGender(e.target.value as Gender)}
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Your Birthday</label>
              <div className="relative">
                <input 
                  type="date" 
                  className="w-full bg-slate-950 border border-slate-700 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold text-sm"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Default Language</label>
            <select 
              className="w-full bg-slate-950 border border-slate-700 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              {LANGUAGES.map(lang => (
                <option key={lang.code} value={lang.code}>{lang.name}</option>
              ))}
            </select>
          </div>

          <div className="pt-2">
            <div className="bg-slate-950/50 rounded-2xl p-4 border border-slate-800 mb-4 flex justify-between items-center">
              <span className="text-xs font-bold text-slate-400">Match with:</span>
              <div className="flex gap-2">
                <select 
                  className="bg-transparent text-xs font-bold text-blue-400 outline-none"
                  value={targetGender}
                  onChange={(e) => setTargetGender(e.target.value as Gender)}
                >
                  <option value="both">All</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
                <select 
                  className="bg-transparent text-xs font-bold text-blue-400 outline-none"
                  value={targetCountry}
                  onChange={(e) => setTargetCountry(e.target.value)}
                >
                  {COUNTRIES.map(c => (
                    <option key={c.code} value={c.code}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 py-5 rounded-2xl font-black text-xl shadow-xl shadow-blue-500/30 flex items-center justify-center gap-3 transition-all active:scale-[0.98]"
            >
              <Video className="w-6 h-6" />
              START VIDEO CHAT
            </button>
          </div>

          <p className="text-center text-[10px] text-slate-600 font-bold uppercase tracking-tighter">
            Strictly 18+ only. Any misconduct results in permanent IP ban.
          </p>
        </form>
      </div>
    </div>
  );
};
