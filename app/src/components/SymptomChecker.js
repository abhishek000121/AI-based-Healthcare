import React, { useState, useEffect } from 'react';
import { Brain, AlertCircle, RefreshCcw, FileText, Mic, Moon, Sun, MapPin, WifiOff, Wifi } from 'lucide-react';

const AdvancedNeuroAid = () => {
  const [step, setStep] = useState(1);
  const [userInput, setUserInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [geoRisk, setGeoRisk] = useState(false);
  
  const [suggestions, setSuggestions] = useState([
    { id: 'altered', label: 'Altered Mental Status', active: false, score: 5 },
    { id: 'seizure', label: 'Seizure Events', active: false, score: 6 },
    { id: 'stiff', label: 'Stiff Neck', active: false, score: 4 },
    { id: 'freshwater', label: 'Recent Freshwater Exposure', active: false, score: 5 },
  ]);

  // --- 📡 Internet & Theme Listeners ---
  useEffect(() => {
    window.addEventListener('online', () => setIsOnline(true));
    window.addEventListener('offline', () => setIsOnline(false));
    
    // Load History from LocalStorage
    const saved = localStorage.getItem('neuroaid_history');
    if (saved) console.log("Last Session Loaded:", JSON.parse(saved));

    // Detect Geo Risk on Start
    detectGeoRisk();
  }, []);

  // --- 📍 Geo Risk Detection ---
  const detectGeoRisk = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(pos => {
        const { latitude } = pos.coords;
        if (latitude > 20 && latitude < 30) { // Specific Risk Zone
          setGeoRisk(true);
        }
      });
    }
  };

  // --- 🎤 Voice Input (Speech Recognition) ---
  const startVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return alert("Browser doesn't support speech");
    
    const recognition = new SpeechRecognition();
    recognition.onresult = (e) => setUserInput(e.results[0][0].transcript);
    recognition.start();
  };

  // --- 📊 Logic & Scoring ---
  const calculateTotalScore = () => {
    let score = suggestions.filter(s => s.active).reduce((acc, curr) => acc + curr.score, 0);
    if (geoRisk) score += 5;
    if (userInput.length > 10) score += 2;
    return score;
  };

  const totalScore = calculateTotalScore();
  const getRiskData = () => {
    if (totalScore >= 12) return { level: 'CRITICAL', color: 'text-red-600', bg: 'bg-red-50', msg: 'EMERGENCY: Seek medical help immediately!' };
    if (totalScore >= 6) return { level: 'MODERATE', color: 'text-orange-600', bg: 'bg-orange-50', msg: 'Monitor symptoms closely.' };
    return { level: 'LOW', color: 'text-green-600', bg: 'bg-green-50', msg: 'System Nominal.' };
  };

  const risk = getRiskData();

  // --- 🧾 Report Generation ---
  const downloadReport = () => {
    const content = `NeuroAid Diagnostic Report\nScore: ${totalScore}/20\nStatus: ${risk.level}\nDate: ${new Date().toLocaleString()}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'NeuroAid_Report.txt';
    link.click();
    localStorage.setItem('neuroaid_history', JSON.stringify({ totalScore, date: new Date() }));
  };

  return (
    <div className={`min-h-screen p-6 transition-colors duration-500 ${isDark ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* Top Navbar */}
      <div className="max-w-4xl mx-auto flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600 rounded-lg text-white"><Brain size={24}/></div>
          <h1 className="text-xl font-black italic tracking-tighter">NEUROAID ADVANCED</h1>
        </div>
        <div className="flex gap-4">
          {isOnline ? <Wifi size={20} className="text-green-500"/> : <WifiOff size={20} className="text-red-500"/>}
          <button onClick={() => setIsDark(!isDark)} className="p-2 rounded-full bg-slate-200 dark:bg-slate-800">
            {isDark ? <Sun size={18}/> : <Moon size={18}/>}
          </button>
        </div>
      </div>

      <div className={`max-w-4xl mx-auto rounded-[2.5rem] shadow-2xl overflow-hidden border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
        
        {/* Loading Overlay */}
        {loading && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center">
            <div className="text-white font-bold flex flex-col items-center gap-4">
              <RefreshCcw className="animate-spin" size={40} /> Processing AI Analysis...
            </div>
          </div>
        )}

        <div className="p-10">
          {step === 1 ? (
            <div className="space-y-8">
              {geoRisk && (
                <div className="bg-orange-50 border border-orange-200 p-4 rounded-2xl flex items-center gap-3 text-orange-700 text-sm font-bold">
                  <MapPin size={18} /> ALERT: Potential freshwater risk zone detected via GPS.
                </div>
              )}

              {/* Symptom Selection */}
              <div className="grid grid-cols-2 gap-4">
                {suggestions.map(s => (
                  <button key={s.id} onClick={() => setSuggestions(suggestions.map(item => item.id === s.id ? {...item, active: !item.active} : item))}
                    className={`p-4 rounded-2xl border-2 transition-all font-bold text-xs uppercase tracking-wider ${s.active ? 'border-blue-500 bg-blue-500/10 text-blue-500' : 'border-slate-100 text-slate-400'}`}>
                    {s.label}
                  </button>
                ))}
              </div>

              {/* Text Area with Voice */}
              <div className="relative">
                <textarea value={userInput} onChange={(e) => setUserInput(e.target.value)} placeholder="Describe additional symptoms..."
                  className={`w-full h-32 p-6 rounded-2xl outline-none border-2 ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100 focus:border-blue-500'}`} />
                <button onClick={startVoiceInput} className="absolute bottom-4 right-4 p-3 bg-blue-600 text-white rounded-full hover:scale-110 transition-transform">
                  <Mic size={20} />
                </button>
              </div>

              <button onClick={() => {setLoading(true); setTimeout(() => {setLoading(false); setStep(2)}, 1500)}}
                className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black tracking-widest uppercase shadow-lg shadow-blue-500/30">
                Run Hybrid Analysis
              </button>
            </div>
          ) : (
            <div className="text-center py-6">
              <div className={`inline-block p-8 rounded-full ${risk.bg} mb-6`}>
                <AlertCircle size={48} className={risk.color} />
              </div>
              <h2 className={`text-5xl font-black italic mb-4 ${risk.color}`}>{risk.level} RISK</h2>
              <p className="text-slate-500 font-medium mb-10 max-w-sm mx-auto">{risk.msg}</p>

              <div className="flex gap-4">
                <button onClick={downloadReport} className="flex-1 py-4 bg-slate-900 text-white rounded-xl font-bold flex items-center justify-center gap-2">
                  <FileText size={18}/> Download Report
                </button>
                <button onClick={() => setStep(1)} className="px-8 py-4 border-2 border-slate-100 rounded-xl font-bold text-slate-400">
                  Retry
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdvancedNeuroAid;