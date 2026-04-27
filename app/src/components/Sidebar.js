import { 
  Activity, 
  AlertCircle, 
  Calendar, 
  ShieldCheck, 
  MapPin, 
  Settings,
  LogOut,
  PhoneCall,
  Bell
} from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
  // Navigation Items
  const menuItems = [
    { id: 'dashboard', icon: <Activity size={22} />, label: "Health Dashboard" },
    { id: 'symptoms', icon: <AlertCircle size={22} />, label: "AI Symptom Checker" },
    { id: 'appointments', icon: <Calendar size={22} />, label: "Appointments" },
    { id: 'prevention', icon: <ShieldCheck size={22} />, label: "Prevention Hub" },
    { id: 'map', icon: <MapPin size={22} />, label: "Emergency Map" },
  ];

  // Fix: ID ko 'help' kar diya taaki App.js se connect ho jaye
  const utilityItems = [
    { id: 'notifications', icon: <Bell size={20} />, label: "Notifications", count: 3 },
    { id: 'help', icon: <PhoneCall size={20} />, label: "Help Center" }, // ID Changed here
    { id: 'settings', icon: <Settings size={20} />, label: "Settings" },
  ];

  return (
    <aside className="w-72 bg-[#0f172a] h-screen flex flex-col border-r border-white/5 shadow-2xl overflow-hidden">
      
      {/* Brand Logo */}
      <div className="p-8 flex items-center gap-3">
        <div className="bg-blue-600 p-2 rounded-xl">
          <Activity className="text-white" size={24} />
        </div>
        <h1 className="text-white font-black italic tracking-tighter text-xl uppercase">
          Neuro<span className="text-blue-500">Guard</span>
        </h1>
      </div>

      <div className="flex-1 overflow-y-auto px-4 space-y-8 custom-scrollbar">
        
        {/* Main Menu */}
        <div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4 px-4">Main Menu</p>
          <div className="space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${
                  activeTab === item.id ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.icon}
                <span className="font-bold text-sm">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Support & Tools - Fixed Click functionality */}
        <div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4 px-4">Support & Tools</p>
          <div className="space-y-1">
            {utilityItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all ${
                  activeTab === item.id ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-4">
                  {item.icon}
                  <span className="font-bold text-sm">{item.label}</span>
                </div>
                {item.count && (
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded-lg ${
                    activeTab === item.id ? 'bg-white text-blue-600' : 'bg-red-500 text-white'
                  }`}>
                    {item.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Logout Footer */}
      <div className="p-6 border-t border-white/5">
        <button className="w-full flex items-center gap-4 p-4 rounded-2xl text-red-400 hover:bg-red-500/10 transition-all font-bold text-sm">
          <LogOut size={20} />
          Log Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;