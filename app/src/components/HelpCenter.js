import React, { useState } from 'react';
import { HelpCircle, Search, MessageSquare, Phone, ChevronDown, Book } from 'lucide-react';

const HelpCenter = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    { id: 1, q: "PAM-Guard AI kya hai?", a: "Yeh ek advanced system hai jo paani ke temperature aur pathogen levels ko monitor karke aapko brain-eating amoeba se alert rakhta hai." },
    { id: 2, q: "Appointment kaise book karein?", a: "Sidebar mein Appointments section par jayein, apna doctor aur pasandida slot select karke confirm karein." },
    { id: 3, q: "Emergency mein kya karein?", a: "Turant Emergency Map section kholein aur apne sabse nazdeek ke Hospital ka route follow karein." }
  ];

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-10 duration-700">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-black italic tracking-tighter uppercase text-slate-900">
          Help <span className="text-blue-600">Center</span>
        </h2>
        <div className="mt-6 relative max-w-lg mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search help topics..." 
            className="w-full py-4 pl-12 pr-4 bg-white rounded-2xl border border-slate-100 shadow-sm focus:ring-2 focus:ring-blue-600 outline-none font-bold text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Support Cards */}
        <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-xl group cursor-pointer hover:bg-blue-600 transition-all">
          <MessageSquare size={32} className="mb-4 text-blue-400 group-hover:text-white" />
          <h3 className="text-xl font-black italic uppercase">Live Chat</h3>
          <p className="text-slate-400 group-hover:text-blue-100 text-xs mt-2 font-bold">Hamare experts se baat karein. (Response: 5 min)</p>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl group cursor-pointer hover:border-blue-600 transition-all">
          <Phone size={32} className="mb-4 text-blue-600" />
          <h3 className="text-xl font-black italic uppercase">Helpline</h3>
          <p className="text-slate-500 text-xs mt-2 font-bold uppercase tracking-widest">1800-PAM-HELP</p>
        </div>
      </div>

      {/* FAQs Section */}
      <div className="space-y-4">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Frequently Asked Questions</h3>
        {faqs.map((faq) => (
          <div 
            key={faq.id}
            onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
            className="bg-white border border-slate-100 rounded-3xl overflow-hidden cursor-pointer"
          >
            <div className="p-6 flex justify-between items-center">
              <span className="font-black text-slate-800 text-sm uppercase italic tracking-tight">{faq.q}</span>
              <ChevronDown className={`text-slate-400 transition-transform ${openFaq === faq.id ? 'rotate-180' : ''}`} size={18} />
            </div>
            {openFaq === faq.id && (
              <div className="px-6 pb-6 text-slate-500 text-sm font-medium animate-in slide-in-from-top-2">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default HelpCenter;