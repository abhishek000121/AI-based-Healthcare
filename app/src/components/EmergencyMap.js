import React, { useState } from 'react';
import { MapPin, Navigation, Phone, ShieldAlert, Crosshair, ChevronRight } from 'lucide-react';

const EmergencyMap = () => {
  const [selectedHospital, setSelectedHospital] = useState(null);

  const hospitals = [
    { id: 1, name: "Neural Care Specialized Hospital", dist: "2.4 km", status: "Open 24/7", phone: "+91 9887-12345", lat: 10.12, lng: 76.34 },
    { id: 2, name: "Alappuzha Medical HQ", dist: "5.1 km", status: "Open 24/7", phone: "+91 9887-54321", lat: 10.15, lng: 76.38 },
    { id: 3, name: "City Pathogen Control Center", dist: "8.9 km", status: "Busy", phone: "+91 9887-99999", lat: 10.20, lng: 76.40 }
  ];

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-10 duration-700">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[75vh]">
        
        {/* 1. INTERACTIVE MAP VISUAL (Left - 8 Columns) */}
        <div className="lg:col-span-8 bg-slate-200 rounded-[3rem] relative overflow-hidden shadow-inner border-4 border-white">
          {/* Mock Map Background (Image/Pattern) */}
          <div className="absolute inset-0 bg-[#e5e7eb] flex items-center justify-center">
            <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
            
            {/* User Pulse Location */}
            <div className="relative">
              <div className="absolute -inset-8 bg-blue-500/20 rounded-full animate-ping"></div>
              <div className="relative bg-blue-600 p-4 rounded-full shadow-2xl z-10 border-4 border-white">
                <Crosshair className="text-white" size={24} />
              </div>
            </div>

            {/* Hospital Markers */}
            {hospitals.map((h, i) => (
              <div 
                key={h.id} 
                className={`absolute cursor-pointer transition-transform hover:scale-125`}
                style={{ top: `${30 + i * 15}%`, left: `${40 + i * 10}%` }}
                onClick={() => setSelectedHospital(h)}
              >
                <div className="bg-red-600 p-2 rounded-lg shadow-xl border-2 border-white relative group">
                  <MapPin className="text-white" size={16} />
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-slate-900 text-white text-[8px] font-black px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap">
                    {h.name}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Map Overlay HUD */}
          <div className="absolute top-6 left-6 flex gap-3">
            <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-2xl shadow-sm border border-slate-200 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500"></div> GPS: Active
            </div>
          </div>
        </div>

        {/* 2. EMERGENCY PANELS (Right - 4 Columns) */}
        <div className="lg:col-span-4 space-y-6 flex flex-col">
          
          {/* Active Broadcast Card */}
          <div className="bg-red-600 rounded-[2.5rem] p-6 text-white shadow-2xl shadow-red-200 flex items-center gap-4 animate-pulse">
            <ShieldAlert size={32} />
            <div>
              <h4 className="font-black italic uppercase text-sm leading-none">Emergency Mode</h4>
              <p className="text-[10px] font-bold opacity-80 mt-1 uppercase tracking-widest">Protocol 44 Activated</p>
            </div>
          </div>

          {/* Hospital List */}
          <div className="bg-white rounded-[2.5rem] flex-1 p-6 border border-slate-100 shadow-xl overflow-y-auto custom-scrollbar">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6 px-2">Nearest PAM Wards</h3>
            
            <div className="space-y-4">
              {hospitals.map((h) => (
                <div 
                  key={h.id}
                  onClick={() => setSelectedHospital(h)}
                  className={`p-4 rounded-3xl border-2 transition-all cursor-pointer ${
                    selectedHospital?.id === h.id ? 'border-blue-600 bg-blue-50' : 'border-slate-50 bg-slate-50 hover:border-slate-200'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <h5 className="font-black text-xs uppercase text-slate-800 leading-tight pr-4">{h.name}</h5>
                    <span className="text-[10px] font-bold text-blue-600 whitespace-nowrap">{h.dist}</span>
                  </div>
                  <div className="flex gap-4 mt-4">
                    <button className="flex-1 py-2 bg-white rounded-xl border border-slate-200 text-[9px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-slate-900 hover:text-white transition-all">
                      <Phone size={12}/> Call
                    </button>
                    <button className="flex-1 py-2 bg-blue-600 rounded-xl text-white text-[9px] font-black uppercase tracking-widest flex items-center justify-center gap-2">
                      <Navigation size={12}/> Route
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Support Button */}
          <button className="w-full py-5 bg-slate-950 text-white rounded-[1.8rem] font-black uppercase tracking-[0.2em] text-[10px] flex items-center justify-center gap-3 shadow-xl group">
             Broadcast My Location <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default EmergencyMap;