import React, { useState, useEffect, useRef } from 'react';
import { MousePointer2, Volume2, BrainControls, AlertCircle, CheckCircle, LayoutDashboard, Settings } from 'lucide-react';

const AuraAXSystem = () => {
  // --- STATE MANAGEMENT ---
  const [uiMode, setUiMode] = useState('standard'); // standard, motor, cognitive
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [logs, setLogs] = useState([]);
  const [clickCount, setClickCount] = useState(0);
  const [lastClickTime, setLastClickTime] = useState(0);
  const [feedbackMessage, setFeedbackMessage] = useState("System Ready");

  const synth = window.speechSynthesis;

  // --- COGNITIVE SENTINEL LOGIC ---
  // Detects "Rage Clicking" (3 clicks within 1 second)
  const handleUserClick = () => {
    if (!isMonitoring) return;
    
    const now = Date.now();
    if (now - lastClickTime < 400) {
      setClickCount(prev => prev + 1);
    } else {
      setClickCount(1);
    }
    setLastClickTime(now);

    if (clickCount >= 3) {
      triggerAdaptation('cognitive', "High frustration detected. Simplifying interface.");
      setClickCount(0);
    }
  };

  // --- ADAPTATION ENGINE ---
  const triggerAdaptation = (mode, reason) => {
    setUiMode(mode);
    addLog(`Adaptation: Switched to ${mode} mode (${reason})`);
    speak(reason);
  };

  const addLog = (msg) => {
    setLogs(prev => [msg, ...prev].slice(0, 5));
    setFeedbackMessage(msg);
  };

  const speak = (text) => {
    if (synth.speaking) synth.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 1;
    synth.speak(utter);
  };

  // --- UI COMPONENTS (GENERATIVE) ---
  
  // 1. Standard: A complex, data-heavy layout
  const StandardUI = () => (
    <div className="grid grid-cols-3 gap-4 animate-in fade-in duration-500">
      <div className="col-span-2 p-6 bg-white border rounded-xl shadow-sm">
        <h3 className="font-bold mb-4">Financial Overview Metrics</h3>
        <div className="grid grid-cols-4 gap-2">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="p-4 bg-slate-50 border text-xs text-slate-400">
              Data_Point_{i+100}: <span className="text-blue-600 font-mono">{(Math.random() * 100).toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="p-4 bg-slate-800 text-white rounded-xl">
        <h3 className="text-sm font-bold mb-4">System Settings</h3>
        <div className="space-y-2 text-[10px] opacity-70">
          <p>UDP_PORT: 8080</p>
          <p>SSL_STATUS: ACTIVE</p>
          <p>LATENCY: 24ms</p>
          <button className="w-full py-2 bg-blue-600 rounded">Advanced Config</button>
        </div>
      </div>
    </div>
  );

  // 2. Motor-Optimized: Large targets, massive padding, high contrast
  const MotorUI = () => (
    <div className="flex flex-col gap-8 p-10 animate-in zoom-in duration-300">
      <h2 className="text-4xl font-black text-blue-900 uppercase italic">Control Panel</h2>
      <div className="grid grid-cols-1 gap-10">
        <button className="h-32 text-3xl font-bold bg-green-500 text-white rounded-full border-8 border-green-200 shadow-2xl active:scale-95 transition-all">
          YES / APPROVE
        </button>
        <button className="h-32 text-3xl font-bold bg-red-500 text-white rounded-full border-8 border-red-200 shadow-2xl active:scale-95 transition-all">
          NO / CANCEL
        </button>
      </div>
    </div>
  );

  // 3. Cognitive-Optimized: Step-by-step, simple language, no distractions
  const CognitiveUI = () => (
    <div className="max-w-2xl mx-auto p-8 bg-amber-50 rounded-3xl border-4 border-amber-200 animate-in slide-in-from-bottom duration-500">
      <h2 className="text-3xl font-bold mb-6 text-amber-900">What would you like to do?</h2>
      <div className="space-y-4">
        <div className="p-6 bg-white rounded-2xl shadow-md border-b-4 border-amber-300 cursor-pointer hover:bg-amber-100 transition-colors">
          <p className="text-xl font-semibold">1. Check my money</p>
          <p className="text-slate-500">See how much you have saved.</p>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow-md border-b-4 border-amber-300 cursor-pointer hover:bg-amber-100 transition-colors">
          <p className="text-xl font-semibold">2. Pay a bill</p>
          <p className="text-slate-500">Send money to someone else.</p>
        </div>
        <button onClick={() => setUiMode('standard')} className="text-slate-400 underline mt-8">Go back to normal view</button>
      </div>
    </div>
  );

  return (
    <div 
      className={`min-h-screen transition-colors duration-700 ${uiMode === 'cognitive' ? 'bg-amber-100' : 'bg-slate-100'} p-8 font-sans`}
      onClick={handleUserClick}
    >
      {/* HEADER CONTROLS */}
      <div className="max-w-6xl mx-auto mb-8 flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-4">
          <div className={`p-3 rounded-full ${isMonitoring ? 'bg-green-100 text-green-600 animate-pulse' : 'bg-slate-100 text-slate-400'}`}>
            <BrainControls size={24} />
          </div>
          <div>
            <h1 className="font-bold text-slate-800">Aura-AX Adaptive Core</h1>
            <p className="text-xs text-slate-500 uppercase tracking-widest">{isMonitoring ? 'Sentinel Active' : 'Sentinel Standby'}</p>
          </div>
        </div>

        <div className="flex gap-2">
          <button 
            onClick={() => {setIsMonitoring(!isMonitoring); speak(isMonitoring ? "System Standby" : "System Active")}}
            className={`px-6 py-2 rounded-full font-bold transition-all ${isMonitoring ? 'bg-red-500 text-white' : 'bg-blue-600 text-white'}`}
          >
            {isMonitoring ? 'Disable' : 'Start Aura-AX'}
          </button>
          <button onClick={() => triggerAdaptation('motor', 'Motor optimization enabled')} className="p-2 border rounded-full hover:bg-slate-50"><MousePointer2 size={20} /></button>
          <button onClick={() => triggerAdaptation('standard', 'Returning to standard layout')} className="p-2 border rounded-full hover:bg-slate-50"><LayoutDashboard size={20} /></button>
        </div>
      </div>

      {/* LIVE FEEDBACK BAR */}
      <div className="max-w-6xl mx-auto mb-6 flex items-center gap-4 text-sm font-medium">
        <span className="flex items-center gap-2 px-3 py-1 bg-white border rounded-full text-blue-600">
          <AlertCircle size={14} /> {feedbackMessage}
        </span>
        {logs.slice(0, 1).map((log, i) => (
          <span key={i} className="text-slate-400 animate-in fade-in slide-in-from-left">{log}</span>
        ))}
      </div>

      {/* DYNAMIC CONTENT AREA */}
      <main className="max-w-6xl mx-auto">
        {uiMode === 'standard' && <StandardUI />}
        {uiMode === 'motor' && <MotorUI />}
        {uiMode === 'cognitive' && <CognitiveUI />}
      </main>

      {/* DEMO INSTRUCTIONS */}
      <div className="max-w-6xl mx-auto mt-12 p-6 bg-blue-900 text-blue-100 rounded-2xl shadow-xl">
        <h4 className="font-bold mb-4 flex items-center gap-2"><CheckCircle size={18}/> Live Demonstration Guide</h4>
        <div className="grid grid-cols-3 gap-6 text-sm">
          <div className="p-4 bg-blue-800/50 rounded-lg border border-blue-700">
            <p className="font-bold text-white mb-1">1. Test Cognitive Sentinel</p>
            <p className="opacity-80">Click rapidly anywhere on the screen 3-4 times. The AI will detect "Rage Clicking" and switch to the Simple Wizard.</p>
          </div>
          <div className="p-4 bg-blue-800/50 rounded-lg border border-blue-700">
            <p className="font-bold text-white mb-1">2. Test Motor Mode</p>
            <p className="opacity-80">Click the Cursor icon in the top right. UI adapts for tremors by maximizing target sizes.</p>
          </div>
          <div className="p-4 bg-blue-800/50 rounded-lg border border-blue-700">
            <p className="font-bold text-white mb-1">3. Multimodal Audio</p>
            <p className="opacity-80">Turn up your volume. Every adaptation is narrated by the AI to assist visually impaired users.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuraAXSystem;