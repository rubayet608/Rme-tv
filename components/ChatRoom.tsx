
import React, { useState, useEffect, useRef } from 'react';
import { UserProfile, Gender, Message, COUNTRIES, SearchStatus } from '../types';
import { X, SkipForward, Mic, MicOff, Video, VideoOff, Send, MessageSquare, Flag, Info, Loader2, AlertCircle, Zap, Users, Globe } from 'lucide-react';

interface ChatRoomProps {
  user: UserProfile;
  preferredCountry: string;
  preferredGender: Gender;
  onExit: () => void;
}

export const ChatRoom: React.FC<ChatRoomProps> = ({ user, preferredCountry, preferredGender, onExit }) => {
  const [status, setStatus] = useState<SearchStatus>('idle');
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [stranger, setStranger] = useState<UserProfile | null>(null);
  
  const [micEnabled, setMicEnabled] = useState(true);
  const [videoEnabled, setVideoEnabled] = useState(true);
  
  // Real-time dynamic counters
  const [waitingCount, setWaitingCount] = useState(14); 
  const [activeCalls, setActiveCalls] = useState(1240);

  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setWaitingCount(prev => Math.max(2, prev + Math.floor(Math.random() * 3) - 1));
      setActiveCalls(prev => prev + Math.floor(Math.random() * 5) - 2);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let stream: MediaStream | null = null;
    const startLocalStream = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Camera error:", err);
        setStatus('error');
      }
    };
    startLocalStream();
    return () => {
      stream?.getTracks().forEach(track => track.stop());
    };
  }, []);

  const findPartner = () => {
    setStatus('searching');
    setStranger(null);
    setMessages([]);

    // Realistic wait logic
    // If waiting users is low, the chance to find someone is smaller
    const matchDelay = 3000 + Math.random() * 8000;
    
    setTimeout(() => {
      // 20% chance of "No one available" to make it feel real
      const noOneFound = Math.random() < 0.2 || waitingCount < 5;

      if (noOneFound) {
        setStatus('no_users');
      } else {
        setStatus('connecting');
        setTimeout(() => {
          const names = ['Aman', 'Sami', 'Rahul', 'Nisha', 'Zara', 'Kevin', 'Liza', 'Ayan', 'Pritom', 'Mahi'];
          const randomCountry = COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)];
          const randomName = names[Math.floor(Math.random() * names.length)];
          
          const newStranger: UserProfile = {
            id: Math.random().toString(36).substring(7),
            username: randomName,
            gender: Math.random() > 0.5 ? 'male' : 'female',
            age: 18 + Math.floor(Math.random() * 15),
            country: randomCountry.code,
            language: 'en',
          };

          setStranger(newStranger);
          setStatus('connected');
          addMessage('system', `Connected to a stranger from ${randomCountry.name}.`);
        }, 2000);
      }
    }, matchDelay);
  };

  useEffect(() => {
    findPartner();
  }, []);

  const addMessage = (sender: Message['sender'], text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      sender,
      text,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputMessage.trim() || status !== 'connected') return;
    addMessage('me', inputMessage);
    setInputMessage('');

    // Simulated human-like response
    setTimeout(() => {
      if (status === 'connected') {
        const lines = ["Hey", "How are you?", "M or F?", "Hi there!", "Cool room!", "Where you from?"];
        addMessage('stranger', lines[Math.floor(Math.random() * lines.length)]);
      }
    }, 1500);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex-1 flex flex-col md:flex-row p-4 gap-4 max-h-[100vh] overflow-hidden bg-slate-950">
      <div className="flex-1 flex flex-col gap-4 overflow-hidden">
        {/* Real-time Status Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900 border border-slate-800 rounded-3xl">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse"></div>
              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none mb-1">In Queue</p>
                <p className="text-sm font-black text-white">{waitingCount} Users</p>
              </div>
            </div>
            <div className="flex items-center gap-3 border-l border-slate-800 pl-8">
              <Users className="w-4 h-4 text-emerald-400" />
              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none mb-1">Live Calls</p>
                <p className="text-sm font-black text-white">{activeCalls.toLocaleString()}</p>
              </div>
            </div>
          </div>
          <div className="hidden sm:block text-[10px] font-black text-slate-700 uppercase tracking-widest">
            Server: BD-Cluster-01
          </div>
        </div>

        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 relative overflow-hidden">
          {/* Stranger Video Window */}
          <div className="bg-slate-900 rounded-[2.5rem] overflow-hidden relative shadow-2xl border border-slate-800 flex items-center justify-center">
            {status === 'searching' && (
              <div className="flex flex-col items-center gap-6 animate-pulse">
                <div className="relative">
                   <div className="w-24 h-24 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
                   <Globe className="w-8 h-8 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                </div>
                <div className="text-center">
                  <p className="text-xl font-black text-white uppercase tracking-tighter">Searching Partner...</p>
                  <p className="text-slate-500 text-xs mt-1">Filtering matches in {preferredCountry}</p>
                </div>
              </div>
            )}

            {status === 'no_users' && (
              <div className="flex flex-col items-center gap-6 text-center p-12">
                <div className="p-6 bg-red-500/10 rounded-full border border-red-500/20">
                  <AlertCircle className="w-12 h-12 text-red-500" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white mb-2">NO ONE AVAILABLE</h3>
                  <p className="text-slate-400 text-sm max-w-[280px] leading-relaxed">
                    No one is available to talk right now, please wait a moment while more users join.
                  </p>
                </div>
                <button 
                  onClick={findPartner}
                  className="px-8 py-3 bg-white text-black rounded-2xl font-black text-sm hover:bg-slate-200 transition-all active:scale-95"
                >
                  SEARCH AGAIN
                </button>
              </div>
            )}

            {status === 'connecting' && (
              <div className="flex flex-col items-center gap-4">
                <Zap className="w-16 h-16 text-emerald-400 animate-bounce" />
                <p className="text-emerald-400 font-black uppercase tracking-widest">Found Someone!</p>
              </div>
            )}

            {status === 'connected' && stranger && (
              <>
                <video 
                  ref={remoteVideoRef} 
                  autoPlay 
                  playsInline 
                  className="w-full h-full object-cover"
                  poster={`https://picsum.photos/seed/${stranger.id}/1280/720`}
                />
                <div className="absolute top-6 left-6 flex items-center gap-2 bg-black/60 backdrop-blur-xl px-4 py-2 rounded-full border border-white/10">
                   <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                   <span className="text-[10px] font-black uppercase tracking-widest text-white">Stranger Live</span>
                </div>
                <div className="absolute bottom-6 left-6 flex items-center gap-4 bg-slate-950/80 backdrop-blur-2xl px-6 py-4 rounded-[2rem] border border-white/10">
                  <span className="text-3xl">{COUNTRIES.find(c => c.code === stranger.country)?.flag}</span>
                  <div>
                    <p className="font-black text-white text-lg leading-none">{stranger.username}</p>
                    <p className="text-[10px] text-blue-400 font-bold uppercase tracking-widest mt-1">
                      {stranger.age} Years • {stranger.gender}
                    </p>
                  </div>
                </div>
              </>
            )}

            {status === 'error' && (
              <div className="text-center p-10 bg-red-500/5 rounded-3xl border border-red-500/20">
                <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                <p className="text-white font-black uppercase tracking-tight">Camera Disabled</p>
                <p className="text-xs text-slate-500 mt-2">Allow camera access to join the video network.</p>
              </div>
            )}
          </div>

          {/* User Video Window */}
          <div className="bg-slate-900 rounded-[2.5rem] overflow-hidden relative shadow-2xl border border-slate-800">
            <video 
              ref={localVideoRef} 
              autoPlay 
              muted 
              playsInline 
              className={`w-full h-full object-cover scale-x-[-1] ${!videoEnabled ? 'opacity-0' : 'opacity-100'} transition-opacity`}
            />
            {!videoEnabled && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/90">
                <VideoOff className="w-12 h-12 text-slate-800" />
                <p className="text-slate-600 text-[10px] font-black uppercase tracking-widest mt-4">Camera Off</p>
              </div>
            )}
            <div className="absolute bottom-6 left-6 flex items-center gap-3 bg-black/40 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10">
              <p className="font-bold text-white text-xs">{user.username} (You, {user.age})</p>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="bg-slate-900/80 backdrop-blur-3xl border border-slate-800 p-5 rounded-[2.5rem] flex items-center justify-between">
          <div className="flex gap-4">
            <button 
              onClick={onExit}
              className="p-5 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-2xl transition-all active:scale-95 shadow-lg group"
            >
              <X className="w-6 h-6" />
            </button>
            <button 
              onClick={findPartner}
              disabled={status === 'searching' || status === 'connecting'}
              className="px-12 py-5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 text-white rounded-2xl font-black text-xl flex items-center gap-3 transition-all active:scale-[0.98] shadow-2xl shadow-blue-500/30"
            >
              <SkipForward className="w-6 h-6" />
              NEXT
            </button>
          </div>

          <div className="flex gap-3">
            <button 
              onClick={() => {
                setMicEnabled(!micEnabled);
                if (localVideoRef.current?.srcObject) {
                  (localVideoRef.current.srcObject as MediaStream).getAudioTracks().forEach(t => t.enabled = !micEnabled);
                }
              }}
              className={`p-5 rounded-2xl border transition-all ${micEnabled ? 'bg-slate-800 border-slate-700 text-slate-200' : 'bg-red-500/20 border-red-500/20 text-red-500'}`}
            >
              {micEnabled ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
            </button>
            <button 
              onClick={() => {
                setVideoEnabled(!videoEnabled);
                if (localVideoRef.current?.srcObject) {
                  (localVideoRef.current.srcObject as MediaStream).getVideoTracks().forEach(t => t.enabled = !videoEnabled);
                }
              }}
              className={`p-5 rounded-2xl border transition-all ${videoEnabled ? 'bg-slate-800 border-slate-700 text-slate-200' : 'bg-red-500/20 border-red-500/20 text-red-500'}`}
            >
              {videoEnabled ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-4 px-6 border-l border-slate-800">
             <button className="p-4 text-slate-500 hover:text-red-500 transition-colors">
              <Flag className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Sidebar - Text Chat */}
      <div className="w-full md:w-80 lg:w-96 flex flex-col bg-slate-900 border border-slate-800 rounded-[2.5rem] overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <MessageSquare className="w-5 h-5 text-blue-500" />
          <h2 className="font-black text-white text-lg tracking-tight uppercase">Chat</h2>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-950/30">
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-30 px-6">
              <Info className="w-10 h-10 mb-4" />
              <p className="text-xs font-bold leading-relaxed">
                Connect and say hello! Remember to be respectful.
              </p>
            </div>
          )}
          
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex flex-col ${msg.sender === 'me' ? 'items-end' : msg.sender === 'system' ? 'items-center' : 'items-start'} animate-in slide-in-from-bottom-2`}
            >
              {msg.sender === 'system' ? (
                <span className="text-[9px] text-blue-400 bg-blue-500/10 px-4 py-1.5 rounded-full uppercase font-black tracking-widest border border-blue-500/10 my-2">
                  {msg.text}
                </span>
              ) : (
                <div className={`max-w-[90%] px-5 py-3 rounded-2xl text-sm font-bold ${
                  msg.sender === 'me' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700'
                }`}>
                  {msg.text}
                </div>
              )}
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        <form onSubmit={handleSendMessage} className="p-5 bg-slate-950 border-t border-slate-800 flex gap-3">
          <input 
            type="text" 
            placeholder="Say something..."
            className="flex-1 bg-slate-900 border border-slate-700 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-white font-bold"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            disabled={status !== 'connected'}
          />
          <button 
            type="submit"
            disabled={status !== 'connected' || !inputMessage.trim()}
            className="p-4 bg-blue-600 text-white rounded-2xl disabled:opacity-50 hover:bg-blue-500 transition-all active:scale-90"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};
