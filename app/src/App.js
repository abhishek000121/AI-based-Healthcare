import React, { useState, useEffect } from 'react';
import Header from './components/Header'; 
import ChatSection from './components/ChatSection';
import Sidebar from './components/Sidebar';
import SymptomChecker from './components/SymptomChecker';
import Appointments from './components/Appointments'; // Naya import
import PreventionHub from './components/PreventionHub';
import EmergencyMap from './components/EmergencyMap';
import Notification from './components/Notification';
import HelpCenter from './components/HelpCenter';
import Settings from './components/Settings';
import { 
  Activity, BrainCircuit, ChevronRight 
} from 'lucide-react';

const PAM_Enterprise_App = () => {
  // --- STATES ---
  const [activeTab, setActiveTab] = useState('welcome'); 
  const [waterTemp, setWaterTemp] = useState(28.5); 
  const [lastSync, setLastSync] = useState(new Date().toLocaleTimeString());

  // --- TEMPERATURE & RISK LOGIC ---
  const getRiskDetails = (temp) => {
    if (temp > 30) return { label: 'Extreme Danger', color: 'bg-red-700', text: 'text-white', border: 'border-red-900' };
    if (temp > 25) return { label: 'High Alert', color: 'bg-slate-900', text: 'text-cyan-400', border: 'border-orange-500' };
    return { label: 'Safe / Low Risk', color: 'bg-emerald-600', text: 'text-white', border: 'border-emerald-800' };
  };

  const risk = getRiskDetails(waterTemp);
  const dynamicScore = Math.min(100, Math.max(0, (waterTemp - 15) * 4)).toFixed(1);

  // --- REAL-TIME SIMULATION (Temperature fluctuations) ---
  useEffect(() => {
    const interval = setInterval(() => {
      setWaterTemp(prev => parseFloat((prev + (Math.random() - 0.5) * 0.2).toFixed(1)));
      setLastSync(new Date().toLocaleTimeString());
    }, 4000);
    return () => clearInterval(interval);
  }, []);

   return (
    
    <div className="flex min-h-screen bg-[#F8FAFC] font-sans text-slate-900">
      
      {/* 1. SIDEBAR (Passed props for state control) */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex-1 flex flex-col transition-all duration-500">
        
        {/* 2. HEADER */}
        <Header />
        
        <main className="p-8 flex-1">
          
          {/* CASE 1: DASHBOARD VIEW (6 Cards) */}
          {activeTab === 'dashboard' && (
            <div className="animate-in fade-in slide-in-from-bottom-5 duration-700">
              <div className="flex justify-between items-center mb-10">
                <div className="flex flex-col">
                  <h1 className="text-4xl font-black italic tracking-tighter uppercase text-slate-900 leading-none">
                    Live Telemetry <span className="text-blue-600">Hub</span>
                  </h1>
                  <p className="text-[10px] font-black text-slate-400 mt-2 tracking-[0.3em] uppercase italic">Neural Monitoring Active</p>
                </div>
                <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-green-500 animate-ping"></span>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest text-xs">System Live</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Card 1: Risk Index */}
                <div className={`p-8 rounded-[2.5rem] shadow-xl border-b-8 transition-all duration-500 hover:-translate-y-2 ${dynamicScore > 70 ? 'bg-red-50 border-red-600' : 'bg-white border-blue-600'}`}>
                  <div className="flex justify-between items-start mb-6">
                    <div className={`p-3 rounded-2xl font-bold uppercase text-[10px] tracking-widest ${dynamicScore > 70 ? 'bg-red-200 text-red-700' : 'bg-blue-50 text-blue-600'}`}>01. Risk Assessment</div>
                  </div>
                  <h3 className="text-6xl font-black italic tracking-tighter text-slate-900">{dynamicScore}%</h3>
                  <div className="overflow-hidden h-2.5 mt-8 rounded-full bg-slate-100 shadow-inner">
                    <div className="h-full bg-blue-600" style={{ width: `${dynamicScore}%` }}></div>
                  </div>
                </div>

                {/* Card 2: Environment Tracking */}
                <div className={`${risk.color} p-8 rounded-[2.5rem] shadow-xl text-white border-b-8 ${risk.border} transition-all duration-300`}>
                  <h3 className="text-3xl font-black italic tracking-tighter italic">{risk.label}</h3>
                  <p className="mt-2 font-bold text-sm">Water Temp: {waterTemp}°C</p>
                  <input 
                    type="range" min="15" max="40" step="0.5" value={waterTemp} 
                    onChange={(e) => setWaterTemp(parseFloat(e.target.value))} 
                    className="w-full mt-10 accent-white" 
                  />
                </div>

                {/* Card 3: Emergency SOS */}
                <div className={`p-8 rounded-[2.5rem] shadow-xl border-b-8 transition-all duration-500 ${dynamicScore > 70 ? 'bg-red-600 text-white animate-pulse border-red-900' : 'bg-white border-red-500'}`}>
                  <h3 className="text-2xl font-black italic uppercase tracking-tighter">SOS Response</h3>
                  <button className={`w-full mt-10 py-5 rounded-[1.5rem] font-black text-[10px] uppercase tracking-[0.2em] transition-all ${dynamicScore > 70 ? 'bg-white text-red-600 shadow-2xl scale-105' : 'bg-red-600 text-white'}`}>
                    {dynamicScore > 70 ? "Hospital Route Active" : "Find PAM Ward"}
                  </button>
                </div>

                {/* Card 4: Neural Flow Visualizer */}
                <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border-b-8 border-emerald-500">
                  <h3 className="text-2xl font-black italic text-slate-800 uppercase tracking-tighter">Neural Sync</h3>
                  <div className="h-20 flex items-end gap-1.5 mt-8">
                    {[...Array(12)].map((_, i) => (
                      <div key={i} className="flex-1 bg-emerald-400 rounded-full animate-pulse" style={{ height: `${Math.random() * 70 + 30}%`, animationDelay: `${i * 0.1}s` }}></div>
                    ))}
                  </div>
                </div>

                {/* Card 5: Pathogen Analytics */}
                <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-xl border-b-8 border-indigo-500 text-white">
                  <h3 className="text-2xl font-black italic tracking-tighter uppercase italic">Pathogen Scan</h3>
                  <div className="mt-8 p-5 bg-white/5 rounded-3xl border border-white/5 flex items-center gap-4">
                    <div className={`h-4 w-4 rounded-full ${waterTemp > 28 ? 'bg-orange-500 shadow-lg' : 'bg-emerald-500'}`}></div>
                    <span className="text-[10px] font-black uppercase tracking-widest">{waterTemp > 28 ? "Detecting Activity" : "Safe Zone"}</span>
                  </div>
                </div>

                {/* Card 6: Hotspot Map */}
                <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border-b-8 border-slate-900">
                  <h3 className="text-2xl font-black italic tracking-tighter uppercase">Regional Alerts</h3>
                  <div className="mt-6 p-4 bg-slate-50 rounded-2xl border border-slate-100 flex justify-between items-center">
                    <span className="text-[11px] font-black text-slate-500 uppercase tracking-widest italic">KERALA HOTSPOTS</span>
                    <span className="text-red-500 animate-pulse text-[11px] font-black">4 ACTIVE</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* CASE 2: SYMPTOM CHECKER VIEW */}
          {activeTab === 'symptoms' && (
            <SymptomChecker />
          )}

          {/* CASE 3: APPOINTMENTS VIEW */}
          {activeTab === 'appointments' && (
            <Appointments />
          )}
          {/* CASE  4: PREVENTION HUB*/}
          {activeTab === 'prevention' && (
  <PreventionHub />
)}

          {/* CASE 5: WELCOME SCREEN (Default) */}
          {activeTab === 'welcome' && (
            <div className="flex flex-col items-center justify-center min-h-[70vh] text-center animate-in zoom-in duration-700">
              <div className="bg-white p-16 rounded-[4.5rem] shadow-2xl border border-slate-100 max-w-2xl relative">
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-blue-600 w-24 h-24 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-blue-200">
                  <BrainCircuit size={50} className="text-white" />
                </div>
                <h1 className="text-5xl font-black text-slate-950 tracking-tighter leading-none italic mt-8">
                  Welcome to <br/><span className="text-blue-600 underline decoration-blue-100">PAM-Guard AI</span>
                </h1>
                <p className="mt-6 text-slate-500 font-medium text-sm leading-relaxed uppercase tracking-wide">
                  Advanced Neural Surveillance & Pathogen Tracking System
                </p>
                <button 
                  onClick={() => setActiveTab('dashboard')}
                  className="mt-12 px-14 py-6 bg-slate-950 text-white rounded-[2rem] font-black uppercase tracking-[0.4em] text-[11px] hover:bg-blue-600 transition-all flex items-center gap-4 mx-auto shadow-2xl active:scale-95"
                >
                  Enter Command Center <ChevronRight size={20} />
                </button>
              </div>
            </div>
          )}
          {/* CASE 7 : NOTIFICATION */}
          {activeTab === 'notifications' && (
  <Notification />
)}

          {/* CASE 6: EMERGENCY MAP */}
          {activeTab === 'map' && (
  <EmergencyMap />
)}
{/* CASE 8: HELP CENTER */}
{activeTab === 'help' && (
  <HelpCenter />
)}
{/* CASER 9: SETTING */}
{activeTab === 'settings' && <Settings />}
        </main>
      </div>

      {/* 3. CHATBOT SECTION */}
      <ChatSection dynamicScore={dynamicScore} />
    </div>
  );
};

export default PAM_Enterprise_App;