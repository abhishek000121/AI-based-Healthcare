import React, { useState, useEffect } from 'react';
import { Activity, Bell, Zap, ChevronDown, User } from 'lucide-react';

const Header = () => {
  // --- USER GIBLI (AVATAR) LOGIC START ---
  // Default avatar URL (Dicebear ki help se, seed "Abhishek" pass kiya hai taaki hamesha same dikhe)
  // Is seed ko badal kar aap different avatars generate kar sakte hain
  const userSeed = "Abhishek"; 
  const avatarUrl = `https://api.dicebear.com/8.x/notionists/svg?seed=${userSeed}&backgroundColor=0f172a,1e293b`;
  // --- USER GIBLI (AVATAR) LOGIC END ---

  return (
    /* h-[10vh] screen ki 10% height lega, w-full 100% width lega */
    <header className="w-full h-[10vh] bg-[#1e293b] flex items-center px-8 border-b border-slate-700 shadow-2xl sticky top-0 z-[100]">
      
      <div className="w-full flex items-center justify-between">
        
        {/* 1. Left Section: Logo & Status (Original vesa hi rahega) */}
        <div className="flex items-center gap-4">
          <div className="bg-blue-600 p-2.5 rounded-2xl shadow-lg shadow-blue-500/20">
            <Zap className="text-white fill-white" size={24} />
          </div>
          <div className="flex flex-col">
            <h1 className="text-white font-black text-2xl italic tracking-tighter leading-none">
              <span className="text-blue-500 italic uppercase">AI ASSISTANT FOR PAM</span>
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="h-2.5 w-2.5 rounded-full bg-green-500 animate-pulse"></span>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">Neural Link Active</p>
            </div>
          </div>
        </div>

        {/* 2. Middle Section: Pulse & Sync Stats (Original vesa hi rahega) */}
        <div className="flex items-center gap-1 bg-slate-900/50 p-1.5 rounded-full border border-slate-700/50">
          <div className="flex items-center gap-4 px-6 py-2 bg-slate-800/40 rounded-full border border-white/5">
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-2 text-slate-400 text-[9px] font-bold uppercase tracking-widest">
                <Activity size={12} className="text-red-500" /> Pulse:
              </div>
              <span className="text-white font-black text-sm uppercase">72 BPM</span>
            </div>
            
            <div className="h-8 w-[1px] bg-slate-700 mx-2"></div>
            
            <div className="flex flex-col items-center">
              <span className="text-blue-400 text-[9px] font-bold uppercase tracking-widest">Sync:</span>
              <span className="text-white font-black text-sm uppercase">98%</span>
            </div>
          </div>
          
          <button className="p-3 text-slate-400 hover:text-white transition-all">
            <Bell size={20} />
          </button>
        </div>

        {/* 3. Right Section: Profile Card (Updated with Gibli/Avatar) */}
        <div className="flex items-center gap-3 bg-[#0f172a] p-1.5 pr-6 rounded-2xl border border-slate-700 hover:border-blue-500 transition-all cursor-pointer group">
          
          {/* PURANA ICON BLOCK: Isse hata kar Avatar lagayenge */}
          {/* <div className="bg-slate-800 p-3 rounded-xl group-hover:bg-slate-700 transition-colors">
            <User className="text-blue-400" size={20} />
          </div> */}

          {/* NAYA AVATAR BLOCK */}
          <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-white/10 shadow-inner group-hover:scale-105 transition-transform duration-300">
             {/* Loading Glow Effect jab tak avatar load ho */}
             <div className="absolute inset-0 bg-slate-800 blur-sm"></div>
             
             {/* Dynamic Avatar Gibli image */}
             <img 
               src={avatarUrl} 
               alt="Abhishek's Avatar" 
               className="relative z-10 w-full h-full object-cover scale-in-center"
               // error handling ke liye (optional)
               onError={(e) => {
                  // e.target.onerror = null; // prevents loops
                  // e.target.src = "purana_user_icon_ka_fallback_yahan_daal_sakte_hain";
                  console.error("Failed to load user avatar.");
               }}
             />
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2">
               <span className="text-white text-xs font-black tracking-widest uppercase leading-none">Abhishek</span>
               <ChevronDown size={14} className="text-slate-600 group-hover:text-blue-500 transition-colors" />
            </div>
            <span className="text-slate-500 text-[9px] font-black uppercase mt-1">Pro Patient Link</span>
          </div>
        </div>

      </div>
    </header>
  );
};

export default Header;