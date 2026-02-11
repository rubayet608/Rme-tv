
import React, { useState, useEffect, useRef } from 'react';
import { UserProfile, Gender, Message, COUNTRIES } from '../types';
import { X, SkipForward, Mic, MicOff, Video, VideoOff, Send, MessageSquare, Flag, Info, CameraOff, AlertCircle, RefreshCw } from 'lucide-react';

interface ChatRoomProps {
  user: UserProfile;
  preferredCountry: string;
  preferredGender: Gender;
  onExit: () => void;
}

export const ChatRoom: React.FC<ChatRoomProps> = ({ user, preferredCountry, preferredGender, onExit }) => {
  const [isSearching, setIsSearching] = useState(true);
  const [isConnected, setIsConnected] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [stranger, setStranger] = useState<UserProfile | null>(null);
  
  const [micEnabled, setMicEnabled] = useState(true);
  const [videoEnabled, setVideoEnabled] = useState(true);
  const [permissionError, setPermissionError] = useState<string | null>(null);
  
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Setup Local Video
  const startLocalStream = async () => {
    setPermissionError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: { ideal: 1280 }, height: { ideal: 720 } }, 
        audio: true 
      });
      streamRef.current = stream;
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }
      // Only start searching once we have camera access
      findStranger();
    } catch (err: any) {
      console.error("Error accessing media devices:", err);
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setPermissionError("Camera and Microphone access was denied. Please enable them in your browser settings to use GlobalConnect.");
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        setPermissionError("No camera or microphone found on your device.");
      } else {
        setPermissionError("An unexpected error occurred while accessing your camera. Please refresh and try again.");
      }
      setIsSearching(false);
    }
  };

  useEffect(() => {
    startLocalStream();
    return () => {
      streamRef.current?.getTracks().forEach(track => track.stop());
    };
  }, []);

  // Simulate Matching Logic
  const findStranger = () => {
    if (permissionError) return;
    
    setIsSearching(true);
    setIsConnected(false);
    setStranger(null);
    setMessages([]);

    const matchDelay = 2000 + Math.random() * 3000;
    setTimeout(() => {
      const countryObj = COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)];
      const names = ['Alex', 'Jordan', 'Sam', 'Taylor', 'Robin', 'Casey', 'Sifat', 'Rahul', 'Anika', 'Mehzabin'];
      const randomName = names[Math.floor(Math.random() * names.length)];
      
      const newStranger: UserProfile = {
        id: Math.random().toString(36).substring(7),
        username: randomName,
        gender: Math.random() > 0.5 ? 'male' : 'female',
        country: countryObj.code,
      };

      setStranger(newStranger);
      setIsConnected(true);
      setIsSearching(false);
      
      addMessage('system', `You are now connected with a stranger from ${countryObj.name}. Say hi!`);
    }, matchDelay);
  };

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
    if (!inputMessage.trim() || !isConnected) return;
    
    addMessage('me', inputMessage);
    setInputMessage('');

    // Mock response
    setTimeout(() => {
      if (isConnected) {
        const responses = ["Hey there!", "Where are you from?", "Hello!", "Nice to meet you.", "Hi!", "Yo!", "Sup?"];
        addMessage('stranger', responses[Math.floor(Math.random() * responses.length)]);
      }
    }, 1500);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const toggleMic = () => {
    if (streamRef.current) {
      const newState = !micEnabled;
      setMicEnabled(newState);
      streamRef.current.getAudioTracks().forEach(t => t.enabled = newState);
    }
  };

  const toggleVideo = () => {
    if (streamRef.current) {
      const newState = !videoEnabled;
      setVideoEnabled(newState);
      streamRef.current.getVideoTracks().forEach(t => t.enabled = newState);
    }
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row p-4 gap-4 max-h-[100vh]">
      {/* Video Section */}
      <div className="flex-1 flex flex-col gap-4">
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 relative">
          {/* Remote Video */}
          <div className="bg-slate-900 rounded-3xl overflow-hidden relative shadow-2xl border border-slate-800">
            {isSearching ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
                <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <div className="text-center px-6">
                  <p className="text-xl font-bold">Searching...</p>
                  <p className="text-slate-400 text-sm">Finding someone new to talk to</p>
                </div>
              </div>
            ) : isConnected && stranger ? (
              <>
                <video 
                  ref={remoteVideoRef} 
                  autoPlay 
                  playsInline 
                  className="w-full h-full object-cover"
                  poster="https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?q=80&w=800&auto=format&fit=crop"
                />
                <div className="absolute bottom-6 left-6 flex items-center gap-3 bg-black/40 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10">
                  <span className="text-xl">{COUNTRIES.find(c => c.code === stranger.country)?.flag}</span>
                  <div>
                    <p className="font-bold text-white text-sm">{stranger.username}</p>
                    <p className="text-[10px] text-white/70 uppercase tracking-widest">{stranger.gender}</p>
                  </div>
                </div>
              </>
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 p-6 text-center">
                <VideoOff className="w-12 h-12 mb-4 opacity-20" />
                <p>Wait for the next person</p>
              </div>
            )}
          </div>

          {/* Local Video */}
          <div className="bg-slate-900 rounded-3xl overflow-hidden relative shadow-2xl border border-slate-800">
            {permissionError ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center space-y-4 bg-slate-900/80 backdrop-blur-sm">
                <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center">
                  <CameraOff className="w-8 h-8 text-red-500" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white">Access Required</h3>
                  <p className="text-sm text-slate-400 leading-relaxed max-w-xs mx-auto">
                    {permissionError}
                  </p>
                </div>
                <button 
                  onClick={startLocalStream}
                  className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-xl font-bold hover:bg-slate-200 transition-all active:scale-95"
                >
                  <RefreshCw className="w-4 h-4" />
                  Try Again
                </button>
              </div>
            ) : (
              <>
                <video 
                  ref={localVideoRef} 
                  autoPlay 
                  muted 
                  playsInline 
                  className={`w-full h-full object-cover scale-x-[-1] ${!videoEnabled ? 'hidden' : ''}`}
                />
                {!videoEnabled && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-800 space-y-4">
                    <VideoOff className="w-12 h-12 text-slate-600" />
                    <p className="text-slate-500 text-sm font-medium uppercase tracking-widest">Camera Off</p>
                  </div>
                )}
                <div className="absolute bottom-6 left-6 flex items-center gap-3 bg-black/40 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10">
                  <span className={`w-2 h-2 rounded-full ${videoEnabled ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`}></span>
                  <p className="font-bold text-white text-sm">You ({user.username})</p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-3xl flex items-center justify-between shadow-lg">
          <div className="flex gap-2">
            <button 
              onClick={onExit}
              className="p-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-xl transition-colors group"
              title="Stop"
            >
              <X className="w-6 h-6" />
            </button>
            <button 
              onClick={findStranger}
              disabled={isSearching || !!permissionError}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold flex items-center gap-2 transition-all active:scale-95"
            >
              <SkipForward className="w-5 h-5" />
              Next Partner
            </button>
          </div>

          <div className="flex gap-2">
            <button 
              onClick={toggleMic}
              disabled={!!permissionError}
              className={`p-3 rounded-xl transition-all ${!permissionError && micEnabled ? 'bg-slate-800 text-slate-200 hover:bg-slate-700' : 'bg-red-500/20 text-red-500'}`}
            >
              {micEnabled ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
            </button>
            <button 
              onClick={toggleVideo}
              disabled={!!permissionError}
              className={`p-3 rounded-xl transition-all ${!permissionError && videoEnabled ? 'bg-slate-800 text-slate-200 hover:bg-slate-700' : 'bg-red-500/20 text-red-500'}`}
            >
              {videoEnabled ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
            </button>
          </div>

          <div className="flex gap-2">
             <button className="p-3 bg-slate-800 text-slate-400 hover:text-slate-200 rounded-xl transition-colors" title="Report">
              <Flag className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Chat Section */}
      <div className="w-full md:w-80 lg:w-96 flex flex-col bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-blue-500" />
            <h2 className="font-bold">Text Chat</h2>
          </div>
          <div className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${isConnected ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-500/10 text-slate-500'}`}>
            {isConnected ? 'Connected' : 'Waiting'}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 && !isSearching && !permissionError && (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
              <Info className="w-8 h-8 mb-2" />
              <p className="text-sm">Start a conversation <br/> with your new friend</p>
            </div>
          )}
          
          {permissionError && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex gap-3 text-red-400">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <p className="text-xs">Chat is limited because camera/mic access was denied.</p>
            </div>
          )}
          
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex flex-col ${msg.sender === 'me' ? 'items-end' : msg.sender === 'system' ? 'items-center' : 'items-start'}`}
            >
              {msg.sender === 'system' ? (
                <span className="text-[10px] text-slate-500 bg-slate-800/50 px-3 py-1 rounded-full uppercase tracking-tighter text-center">
                  {msg.text}
                </span>
              ) : (
                <div className={`max-w-[85%] px-4 py-2 rounded-2xl text-sm ${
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

        <form onSubmit={handleSendMessage} className="p-4 bg-slate-950 border-t border-slate-800 flex gap-2">
          <input 
            type="text" 
            placeholder={isConnected ? "Type a message..." : "Waiting for connection..."}
            className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm disabled:opacity-50"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            disabled={!isConnected}
          />
          <button 
            type="submit"
            disabled={!isConnected || !inputMessage.trim()}
            className="p-2 bg-blue-600 text-white rounded-xl disabled:opacity-50 hover:bg-blue-500 transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};
