import React, { useState } from 'react';
import { User, Bell, Shield, Moon, Sun, Globe, Save } from 'lucide-react';

const Settings = () => {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-10 duration-700 pb-10">
      <div className="mb-10 px-4">
        <h2 className="text-4xl font-black italic tracking-tighter uppercase text-slate-900">
          System <span className="text-blue-600">Settings</span>
        </h2>
        <p className="text-[10px] font-black text-slate-400 mt-2 tracking-[0.3em] uppercase italic">
          Manage your account and preferences
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        
        {/* 1. PROFILE SECTION */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-blue-50 p-3 rounded-2xl text-blue-600">
              <User size={24} />
            </div>
            <h3 className="font-black text-slate-800 uppercase italic tracking-tight">Profile Information</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-slate-400 ml-2">Full Name</label>
              <input type="text" placeholder="Abhishek Gautam" className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none font-bold" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-slate-400 ml-2">Email Address</label>
              <input type="email" placeholder="gautamabhishek398@gmail.com" className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none font-bold" />
            </div>
          </div>
        </div>

        {/* 2. PREFERENCES & THEME */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-purple-50 p-3 rounded-2xl text-purple-600">
                <Moon size={24} />
              </div>
              <h3 className="font-black text-slate-800 uppercase italic tracking-tight">Appearance</h3>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
              <span className="font-bold text-sm text-slate-700">Dark Mode</span>
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className={`w-12 h-6 rounded-full p-1 transition-all ${darkMode ? 'bg-blue-600' : 'bg-slate-300'}`}
              >
                <div className={`bg-white w-4 h-4 rounded-full transition-all ${darkMode ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-orange-50 p-3 rounded-2xl text-orange-600">
                <Bell size={24} />
              </div>
              <h3 className="font-black text-slate-800 uppercase italic tracking-tight">Alerts</h3>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
              <span className="font-bold text-sm text-slate-700">Push Notifications</span>
              <div className="h-6 w-12 bg-emerald-500 rounded-full p-1">
                <div className="bg-white w-4 h-4 rounded-full translate-x-6" />
              </div>
            </div>
          </div>
        </div>

        {/* SAVE BUTTON */}
        <div className="flex justify-end pr-4">
          <button className="flex items-center gap-3 px-10 py-5 bg-slate-900 text-white rounded-[2rem] font-black uppercase tracking-widest text-xs hover:bg-blue-600 transition-all shadow-xl">
            <Save size={18} /> Save Changes
          </button>
        </div>

      </div>
    </div>
  );
};

export default Settings;