import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, User, ChevronDown, Sparkles } from 'lucide-react';
import { sendChatLeadEmail } from '../utils/emailService';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export default function LiveChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "👋 Yo! Welcome to Keyz Sound Studios in Mogoditshane Block, Botswana. We are in a live session right now, but drop a message here (with your contact number or email) and chief engineer Bakang will get back to you in under 2 hours!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasBadge, setHasBadge] = useState(true);

  const endOfMessagesRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setHasBadge(false);
    }
  }, [isOpen]);

  useEffect(() => {
    // Auto scroll down to the newest message
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const typedText = inputValue.trim();
    if (!typedText) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: typedText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Fire-and-forget background sync to notify the engineer email instantly
    sendChatLeadEmail({
      clientName: "Live Chat Visitor",
      contactInfo: "Inbound Live Web Session",
      message: typedText
    }).catch(err => console.log("Chat sync error:", err));

    // Simulated technician typing feedback delay
    setTimeout(() => {
      setIsTyping(false);
      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: "⚡ Boom! Got your message. My console pager just received this. If you left your contact info, I will shoot you a text message/email directly as soon as I am out of this mix. Appreciate you checking us out!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    }, 1800);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      
      {/* Floating Expandable Chat Box Panel */}
      {isOpen && (
        <div className="w-[320px] sm:w-[360px] h-[450px] bg-[#141418] border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden mb-4 animate-in slide-in-from-bottom-6 duration-200">
          
          {/* Box Header */}
          <div className="px-4 py-3 bg-gradient-to-r from-purple-700 to-indigo-800 flex items-center justify-between border-b border-white/5">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-black/30 border border-purple-400 flex items-center justify-center font-bold text-xs text-purple-300">
                  KS
                </div>
                {/* Active/Offline Pulsing LED indicators */}
                <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-amber-400 border-2 border-[#141418]" title="Offline dispatcher mode active"></div>
              </div>
              <div>
                <h4 className="font-display font-semibold text-xs text-white leading-tight">Keyz Studio Dispatcher</h4>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                  <span className="font-mono text-[9px] text-gray-300">Replies under 2h</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-white/70 hover:text-white hover:bg-white/10 p-1.5 rounded-full transition-colors"
              aria-label="Close chat window"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages stream view */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2 max-w-[85%] ${
                  msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
                }`}
              >
                {/* Small indicator head */}
                <div className={`w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-[10px] font-bold ${
                  msg.sender === 'user' ? 'bg-indigo-600 text-white' : 'bg-purple-950/45 text-purple-400 border border-purple-900/40'
                }`}>
                  {msg.sender === 'user' ? 'U' : 'B'}
                </div>

                <div className="flex flex-col">
                  <div className={`px-3 py-2.5 rounded-2xl text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-indigo-600 text-white rounded-tr-none'
                      : 'bg-white/5 border border-white/10 text-gray-200 rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                  <span className="font-mono text-[9px] text-gray-500 mt-1 px-1">
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {/* Simulating typing feedback bubble */}
            {isTyping && (
              <div className="flex gap-2 max-w-[80%] mr-auto">
                <div className="w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-[10px] font-bold bg-purple-950/45 text-purple-400 border border-purple-900/40">
                  B
                </div>
                <div className="flex items-center gap-1 bg-white/5 border border-white/8 px-4 py-3 rounded-2xl rounded-tl-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            )}
            <div ref={endOfMessagesRef} />
          </div>

          {/* Type Message Footer Input */}
          <form onSubmit={handleSend} className="p-3 border-t border-white/5 bg-black/30 flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="w-10 h-10 rounded-full bg-purple-600 hover:bg-purple-500 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed border border-purple-400/20"
              aria-label="Send message"
            >
              <Send className="w-4 h-4 translate-x-0.5" />
            </button>
          </form>

        </div>
      )}

      {/* Primary circular trigger button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 flex items-center justify-center shadow-2xl relative cursor-pointer border border-purple-400/20 text-white transition-transform hover:scale-105"
        aria-label="Toggle live dispatcher assistant chat widget"
      >
        {isOpen ? (
          <ChevronDown className="w-6 h-6 text-white" />
        ) : (
          <>
            <MessageSquare className="w-6 h-6 text-white" />
            {hasBadge && (
              <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 items-center justify-center font-mono text-[9px] text-black font-extrabold">1</span>
              </span>
            )}
          </>
        )}
      </button>

    </div>
  );
}
