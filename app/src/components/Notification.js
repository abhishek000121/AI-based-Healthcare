import React from 'react';
import { Bell, AlertCircle, CheckCircle2, Info, Clock, Trash2 } from 'lucide-react';

const Notification = () => {
  const notifications = [
    {
      id: 1,
      type: 'urgent',
      title: 'Critical Temperature Spike',
      message: 'Water temperature in Zone B has exceeded 32°C. Risk level: High.',
      time: 'Just now',
      icon: <AlertCircle className="text-red-600" size={24} />,
      bgColor: 'bg-red-50',
      borderColor: 'border-red-100'
    },
    {
      id: 2,
      type: 'success',
      title: 'Appointment Confirmed',
      message: 'Your consultation with Dr. Sarah Chen is scheduled for tomorrow at 10:30 AM.',
      time: '45 mins ago',
      icon: <CheckCircle2 className="text-emerald-600" size={24} />,
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-100'
    },
    {
      id: 3,
      type: 'info',
      title: 'System Update',
      message: 'PAM-Guard AI engine updated to v2.4. New pathogen detection patterns added.',
      time: '3 hours ago',
      icon: <Info className="text-blue-600" size={24} />,
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-100'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-10 duration-700">
      <div className="flex justify-between items-center mb-10 px-4">
        <div>
          <h2 className="text-4xl font-black italic tracking-tighter uppercase text-slate-900">
            Notification <span className="text-blue-600">Hub</span>
          </h2>
          <p className="text-[10px] font-black text-slate-400 mt-2 tracking-[0.3em] uppercase italic">
            Recent System & Medical Alerts
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 text-slate-400 hover:text-red-500 transition-colors text-[10px] font-black uppercase tracking-widest">
          <Trash2 size={16} /> Clear All
        </button>
      </div>

      <div className="space-y-4">
        {notifications.map((notif) => (
          <div 
            key={notif.id} 
            className={`${notif.bgColor} border ${notif.borderColor} p-6 rounded-[2.5rem] shadow-sm hover:shadow-md transition-all flex gap-6 items-start group relative overflow-hidden`}
          >
            <div className="bg-white p-4 rounded-2xl shadow-sm group-hover:scale-110 transition-transform">
              {notif.icon}
            </div>
            
            <div className="flex-1 pr-12">
              <div className="flex items-center gap-3 mb-1">
                <h4 className="font-black text-slate-900 uppercase text-sm tracking-tight">
                  {notif.title}
                </h4>
                {notif.type === 'urgent' && (
                  <span className="h-2 w-2 rounded-full bg-red-500 animate-ping"></span>
                )}
              </div>
              <p className="text-slate-600 text-sm font-medium leading-relaxed">
                {notif.message}
              </p>
              <div className="flex items-center gap-2 mt-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <Clock size={12} /> {notif.time}
              </div>
            </div>

            {/* Action Button for each notification */}
            <button className="absolute right-6 top-1/2 -translate-y-1/2 p-3 bg-white/50 rounded-full hover:bg-white transition-all text-slate-400 hover:text-slate-900">
              <Clock size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notification;