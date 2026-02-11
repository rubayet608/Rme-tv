
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { LandingPage } from './components/LandingPage';
import { ChatRoom } from './components/ChatRoom';
import { UserProfile, Gender } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isInRoom, setIsInRoom] = useState(false);
  const [preferredCountry, setPreferredCountry] = useState('GLOBAL');
  const [preferredGender, setPreferredGender] = useState<Gender>('both');

  // Check for saved profile on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('gc_user_profile');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleStart = (profile: UserProfile, country: string, gender: Gender) => {
    setUser(profile);
    setPreferredCountry(country);
    setPreferredGender(gender);
    setIsInRoom(true);
    localStorage.setItem('gc_user_profile', JSON.stringify(profile));
  };

  const handleExit = () => {
    setIsInRoom(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col">
      {!isInRoom ? (
        <LandingPage onStart={handleStart} initialUser={user} />
      ) : (
        <ChatRoom 
          user={user!} 
          preferredCountry={preferredCountry} 
          preferredGender={preferredGender}
          onExit={handleExit}
        />
      )}
    </div>
  );
};

export default App;
