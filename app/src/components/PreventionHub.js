import React from 'react';
import { ShieldCheck, CheckCircle, AlertTriangle, Droplets, Info, ExternalLink } from 'lucide-react';

const PreventionHub = () => {
  const protocols = [
    {
      id: 1,
      title: "Water Safety",
      desc: "Avoid jumping or diving into warm freshwater lakes and rivers.",
      type: "primary",
      icon: <Droplets className="text-blue-500" size={24} />
    },
    {
      id: 2,
      title: "Nose Protection",
      desc: "Use nose clips or keep your head above water during activities.",
      type: "warning",
      icon: <ShieldCheck className="text-orange-500" size={24} />
    },
    {
      id: 3,
      title: "Neti Pot Protocol",
      desc: "Only use boiled, filtered, or distilled water for sinus rinsing.",
      type: "safe",
      icon: <CheckCircle className="text-emerald-500" size={24} />
    }
  ];

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-10 duration-700">
      
      {/* 1. HERO SECTION */}
      <div className="bg-[#0f172a] rounded-[3.5rem] p-12 text-white mb-10 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-4xl font-black italic tracking-tighter uppercase mb-4">
            Prevention <span className="text-blue-500 underline decoration-blue-500/30">Protocol</span>
          </h2>
          <p className="text-slate-400 font-bold text-sm uppercase tracking-widest leading-relaxed">
            Brain-eating amoeba (PAM) infection is rare but preventable. Follow these AI-verified safety guidelines.
          </p>
        </div>
        <ShieldCheck size={180} className="absolute -right-10 -bottom-10 text-white/5 -rotate-12" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* 2. INTERACTIVE GUIDELINES (Left) */}
        <div className="space-y-6">
          <h3 className="text-xl font-black italic uppercase tracking-widest text-slate-800 px-2 flex items-center gap-3">
             <Info size={20} className="text-blue-600"/> Core Safety Cards
          </h3>
          {protocols.map((p) => (
            <div key={p.id} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex gap-6 group">
              <div className="bg-slate-50 p-5 rounded-2xl group-hover:scale-110 transition-transform">
                {p.icon}
              </div>
              <div>
                <h4 className="font-black text-slate-900 uppercase text-md mb-2">{p.title}</h4>
                <p className="text-slate-500 text-sm font-medium leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 3. DOS & DON'TS (Right) */}
        <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-xl">
          <h3 className="text-xl font-black italic uppercase tracking-widest text-slate-800 mb-8">Quick Actions</h3>
          
          <div className="space-y-8">
            <div className="flex items-start gap-5">
              <div className="bg-emerald-100 p-3 rounded-xl text-emerald-600"><CheckCircle size={20}/></div>
              <div>
                <span className="font-black text-xs uppercase tracking-widest text-emerald-600 block mb-1">Do This</span>
                <p className="text-slate-600 text-sm font-bold">Monitor water temperature via PAM-Guard sensors.</p>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <div className="bg-red-100 p-3 rounded-xl text-red-600"><AlertTriangle size={20}/></div>
              <div>
                <span className="font-black text-xs uppercase tracking-widest text-red-600 block mb-1">Don't Do This</span>
                <p className="text-slate-600 text-sm font-bold">Stir up sediment in shallow, warm freshwater areas.</p>
              </div>
            </div>

            {/* AI TIP BOX */}
            <div className="mt-10 p-6 bg-blue-600 rounded-[2rem] text-white shadow-lg shadow-blue-200">
               <div className="flex items-center gap-2 mb-3">
                  <span className="h-2 w-2 bg-white rounded-full animate-ping"></span>
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-80">Pro AI Tip</p>
               </div>
               <p className="italic font-bold text-sm leading-relaxed">
                 "If you experience a sudden fever or headache after freshwater swimming, use the AI Symptom Checker immediately."
               </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PreventionHub;