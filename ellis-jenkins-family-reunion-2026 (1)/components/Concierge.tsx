
import React, { useState, useRef, useEffect } from 'react';
import { getPlanningAdvice } from '../services/geminiService';

const Concierge: React.FC = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: "Hello Ellis-Jenkins family! I'm your Charleston Concierge. Need tips on what to wear to the cookout? Looking for a good breakfast spot near the Hampton Inn? Ask me anything about our 2026 reunion!" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    const aiResponse = await getPlanningAdvice(userMsg);
    setMessages(prev => [...prev, { role: 'ai', text: aiResponse }]);
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-teal-100 flex flex-col h-[600px]">
      <div className="p-8 bg-gradient-to-r from-teal-600 to-emerald-700 text-white flex items-center justify-between shadow-lg">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-2xl shadow-inner border border-white/20">
            <i className="fa-solid fa-wand-magic-sparkles"></i>
          </div>
          <div>
            <h3 className="font-black text-lg tracking-tight">Family Concierge</h3>
            <p className="text-xs text-teal-100 font-bold uppercase tracking-widest">Charleston 2026</p>
          </div>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-6 bg-teal-50/20">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-[1.5rem] px-5 py-4 shadow-sm ${
              m.role === 'user' 
                ? 'bg-teal-600 text-white rounded-br-none border border-teal-500 font-medium' 
                : 'bg-white text-stone-800 border border-teal-100 rounded-bl-none leading-relaxed'
            }`}>
              <p className="text-sm whitespace-pre-wrap">{m.text}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white text-teal-800 shadow-sm border border-teal-100 rounded-[1.5rem] rounded-bl-none px-6 py-4">
              <div className="flex space-x-2">
                <div className="w-2.5 h-2.5 bg-teal-200 rounded-full animate-bounce"></div>
                <div className="w-2.5 h-2.5 bg-teal-300 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-2.5 h-2.5 bg-teal-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 bg-white border-t border-teal-50">
        <div className="flex items-center space-x-3 bg-teal-50/50 rounded-2xl px-5 py-3 border border-teal-100">
          <input 
            type="text" 
            placeholder="Ask about packing, travel, or the schedule..." 
            className="flex-1 bg-transparent border-none focus:outline-none text-sm py-2 text-teal-900 placeholder-teal-400 font-medium"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <button 
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="w-10 h-10 bg-teal-600 text-white rounded-xl flex items-center justify-center hover:bg-teal-700 disabled:bg-stone-200 transition-all shadow-md active:scale-90"
          >
            <i className="fa-solid fa-paper-plane"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Concierge;
