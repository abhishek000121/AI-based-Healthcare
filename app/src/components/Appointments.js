import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, CheckCircle2, ChevronRight, Stethoscope, UserCheck } from 'lucide-react';

const Appointments = () => {
  const [booked, setBooked] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);

  const doctors = [
    { id: 1, name: "Dr. Sarah Chen", specialty: "Neuro-Pathologist", experience: "12 Yrs", image: "https://api.dicebear.com/8.x/avataaars/svg?seed=Sarah" },
    { id: 2, name: "Dr. Rajesh Kumar", specialty: "Infectious Disease", experience: "15 Yrs", image: "https://api.dicebear.com/8.x/avataaars/svg?seed=Rajesh" },
    { id: 3, name: "Dr. Elena Rossi", specialty: "Epidemiologist", experience: "10 Yrs", image: "https://api.dicebear.com/8.x/avataaars/svg?seed=Elena" },
    { id: 4, name: "Dr. Amit Sharma", specialty: "Brain Specialist", experience: "18 Yrs", image: "https://api.dicebear.com/8.x/avataaars/svg?seed=Amit" },
    { id: 5, name: "Dr. Lisa Wong", specialty: "Critical Care", experience: "9 Yrs", image: "https://api.dicebear.com/8.x/avataaars/svg?seed=Lisa" }
  ];

  const timeSlots = [
    "09:00 AM", "10:30 AM", "12:00 PM", "02:30 PM", "04:00 PM", "05:30 PM"
  ];

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-10 duration-700">
      {!booked ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* 1. DOCTOR LIST (Left - 7 Columns) */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-3xl font-black italic tracking-tighter uppercase text-slate-900 px-2">
              Available <span className="text-blue-600">Specialists</span>
            </h2>
            <div className="grid grid-cols-1 gap-4 overflow-y-auto max-h-[60vh] pr-2 custom-scrollbar">
              {doctors.map((doc) => (
                <div 
                  key={doc.id}
                  onClick={() => { setSelectedDoc(doc); setSelectedSlot(null); }}
                  className={`p-5 rounded-[2rem] border-2 transition-all cursor-pointer flex items-center gap-6 group ${
                    selectedDoc?.id === doc.id ? 'border-blue-600 bg-blue-50 shadow-xl' : 'border-white bg-white hover:border-slate-200'
                  }`}
                >
                  <img src={doc.image} alt="doc" className="w-16 h-16 rounded-2xl bg-slate-100 p-1" />
                  <div className="flex-1">
                    <h4 className="font-black text-slate-900 uppercase text-md">{doc.name}</h4>
                    <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">{doc.specialty} • {doc.experience}</p>
                  </div>
                  {selectedDoc?.id === doc.id && <UserCheck className="text-blue-600" size={24} />}
                </div>
              ))}
            </div>
          </div>

          {/* 2. SLOT SELECTION & SUMMARY (Right - 5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0f172a] rounded-[3rem] p-8 text-white shadow-2xl border border-white/5">
              <h3 className="font-black italic uppercase tracking-widest text-sm text-blue-400 mb-8 flex items-center gap-2">
                <Clock size={18}/> Select Time Slot
              </h3>

              {/* Slots Grid */}
              <div className="grid grid-cols-2 gap-3 mb-10">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setSelectedSlot(slot)}
                    className={`py-4 rounded-2xl font-black text-[10px] transition-all border-2 ${
                      selectedSlot === slot 
                      ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/30' 
                      : 'border-white/10 bg-white/5 text-slate-400 hover:border-white/30'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>

              {/* Confirmation Footer inside the card */}
              <div className="pt-6 border-t border-white/10 space-y-4">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-500">
                  <span>Selected Doctor:</span>
                  <span className="text-white">{selectedDoc ? selectedDoc.name : 'None'}</span>
                </div>
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-500">
                  <span>Selected Slot:</span>
                  <span className="text-white">{selectedSlot ? selectedSlot : 'None'}</span>
                </div>

                <button 
                  disabled={!selectedDoc || !selectedSlot}
                  onClick={() => setBooked(true)}
                  className={`w-full py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] transition-all flex items-center justify-center gap-3 mt-4 ${
                    selectedDoc && selectedSlot ? 'bg-blue-600 hover:bg-blue-700 shadow-xl' : 'bg-slate-800 text-slate-600 cursor-not-allowed'
                  }`}
                >
                  Confirm Booking <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>

        </div>
      ) : (
        /* SUCCESS SCREEN */
        <div className="bg-white p-20 rounded-[4rem] shadow-2xl text-center border border-slate-100 animate-in zoom-in">
          <div className="bg-emerald-500 w-24 h-24 rounded-[3rem] flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-emerald-200">
            <CheckCircle2 size={50} className="text-white" />
          </div>
          <h2 className="text-5xl font-black italic tracking-tighter text-slate-900">Appointment Set!</h2>
          <p className="mt-6 text-slate-500 font-bold uppercase text-xs tracking-widest">
            Expert: <span className="text-blue-600">{selectedDoc?.name}</span> <br/>
            Time: <span className="text-slate-900">{selectedSlot}</span>
          </p>
          <button 
            onClick={() => { setBooked(false); setSelectedDoc(null); setSelectedSlot(null); }}
            className="mt-10 px-12 py-5 bg-slate-950 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-blue-600 transition-all"
          >
            Go Back
          </button>
        </div>
      )}
    </div>
  );
};

export default Appointments;