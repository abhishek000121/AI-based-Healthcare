import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, X, MessageCircle } from 'lucide-react';

const ChatSection = ({ dynamicScore }) => {
  const [input, setInput] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hello Abhishek! I am NeuroGuard AI. How are you feeling today?' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isTyping, isOpen]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    const currentInput = input.toLowerCase();
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let aiText = "";
      if (currentInput.includes("hello") || currentInput.includes("hi")) {
        aiText = "Hi Abhishek! I'm monitoring your vitals. Your current risk level is " + dynamicScore + "%.";
      } else if (currentInput.includes("score") || currentInput.includes("risk")) {
        aiText = `Your current risk level is ${dynamicScore}%. Stay away from warm freshwater.`;
      } else {
        aiText = "I've noted your message. Please report any headache or neck stiffness immediately.";
      }

      setMessages((prev) => [...prev, { role: 'bot', text: aiText }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    /* POSITION: Wapas RIGHT side par set kar diya hai */
    <div className="fixed bottom-10 right-10 z-[100] flex flex-col items-end">
      
      {/* --- CHAT WINDOW --- */}
      {isOpen && (
        <div className="mb-6 w-[350px] md:w-[380px] bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.2)] overflow-hidden border border-slate-100 animate-in slide-in-from-bottom-10 duration-300 origin-bottom-right">
          
          {/* Header */}
          <div className="bg-[#0f172a] p-5 flex items-center justify-between text-white">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-xl text-white"><Bot size={20} /></div>
              <div>
                <h3 className="font-black italic tracking-tight text-sm">NeuroGuard AI</h3>
                <p className="text-[9px] text-green-400 font-bold uppercase tracking-widest flex items-center gap-1">
                  <span className="w-1 h-1 bg-green-400 rounded-full animate-pulse"></span> Online
                </p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-all">
              <X size={20} className="text-slate-400" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="h-[350px] overflow-y-auto p-6 bg-slate-50 space-y-4">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-2xl text-[13px] font-medium leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-br-none' 
                    : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex items-center gap-2 text-[10px] font-black text-blue-500 uppercase">
                <span className="w-1 h-1 bg-blue-500 rounded-full animate-bounce"></span>
                Typing...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-slate-100 flex gap-2">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask AI about symptoms..."
              className="flex-1 p-3 rounded-xl bg-slate-100 text-[13px] outline-none focus:ring-2 focus:ring-blue-500/20"
            />
            <button onClick={handleSend} className="p-3 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 transition-all">
              <Send size={18} />
            </button>
          </div>
        </div>
      )}

      {/* --- FLOATING BUTTON (RIGHT SIDE) --- */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 ${
          isOpen ? 'bg-slate-800 rotate-90 scale-90' : 'bg-[#0f172a] hover:scale-110'
        }`}
      >
        {isOpen ? (
          <X className="text-white" size={30} />
        ) : (
          <div className="relative">
            <MessageCircle className="text-white" size={30} />
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-blue-500"></span>
            </span>
          </div>
        )}
      </button>

    </div>
  );
};

export default ChatSection;