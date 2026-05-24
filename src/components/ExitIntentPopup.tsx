import React, { useState, useEffect } from 'react';
import { X, Gift, Send, Sparkles, CheckCircle2 } from 'lucide-react';

export default function ExitIntentPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    // Check if exit-intent has been displayed previously during session
    const hasSeen = sessionStorage.getItem('keyz_seen_exit_popup');
    if (hasSeen) return;

    const handleMouseLeave = (e: MouseEvent) => {
      // Trigger when cursor leaves window of viewport upwards, mimicking heading to close tab
      if (e.clientY < 15) {
        setIsOpen(true);
        sessionStorage.setItem('keyz_seen_exit_popup', 'true');
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setErrorMsg('');
    setIsSubmitted(true);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      {/* Dark overlay backdrop with heavy blur */}
      <div
        className="absolute inset-0 bg-black/85 backdrop-blur-md"
        onClick={() => setIsOpen(false)}
      ></div>

      {/* Glass card modal */}
      <div className="relative w-full max-w-md bg-[#16161c] border border-purple-500/30 rounded-3xl overflow-hidden p-6 md:p-8 shadow-2xl relative z-10 text-center transform transition-all animate-in zoom-in-95 duration-200">
        
        {/* Floating background glowing ball */}
        <div className="absolute -top-12 -left-12 w-32 h-32 rounded-full bg-purple-500/10 blur-xl"></div>
        <div className="absolute -bottom-12 -right-12 w-32 h-32 rounded-full bg-indigo-500/10 blur-xl"></div>

        <button
          onClick={() => setIsOpen(false)}
          className="absolute right-4 top-4 text-gray-400 hover:text-white hover:bg-white/10 p-2 rounded-full transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div>
            <div className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 mx-auto flex items-center justify-center mb-5 border border-purple-400/20 shadow-lg shadow-purple-950/40">
              <Gift className="w-6 h-6 text-white animate-bounce" />
            </div>

            <span className="text-[10px] font-mono tracking-[0.2em] text-purple-400 uppercase font-bold">Exclusive Discount Offer</span>
            
            <h3 className="font-display font-bold text-2xl md:text-3xl text-white mt-1.5 leading-tight">
              Wait! Before You Leave...
            </h3>
            
            <p className="text-gray-300 text-sm mt-3 leading-relaxed max-w-sm mx-auto">
              Get a <strong className="text-amber-300">Free 15-Minute Consultation</strong> with engineer "Keyz" plus <strong className="text-emerald-400">$20 OFF</strong> your very first booking session!
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-3 relative z-10">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email to claim"
                  className="w-full bg-black/40 border border-white/10 rounded-full px-5 py-3 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30 transition-all font-sans"
                  required
                />
              </div>

              {errorMsg && (
                <p className="text-rose-500 text-xs text-left px-4">{errorMsg}</p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-display font-semibold text-sm flex items-center justify-center gap-2 transform hover:scale-[1.02] shadow-lg shadow-purple-950/30 transition-all cursor-pointer border border-purple-400/20"
              >
                Claim $20 Off Coupon <Send className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-5 flex items-center justify-center gap-1.5 text-[10px] text-gray-500 font-mono uppercase">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" /> SECURE INTEGRATED NO SPAM
            </div>
          </div>
        ) : (
          <div className="py-4">
            <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 mx-auto flex items-center justify-center mb-5">
              <CheckCircle2 className="w-8 h-8 text-emerald-400" />
            </div>

            <h3 className="font-display font-bold text-2xl text-white">Your Discount is Active!</h3>
            <p className="text-gray-300 text-sm mt-3 leading-relaxed">
              We have sent an invitation link for your free 15-min call to <strong className="text-white">{email}</strong>. Use coupon code below on booking checkout:
            </p>

            {/* Glowing Promo Box */}
            <div className="mt-6 p-4 rounded-xl bg-black/50 border border-emerald-500/30 font-mono text-center relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-8 h-8 bg-emerald-500/5 rotate-45 transform pointer-events-none"></div>
              <span className="text-[10px] text-emerald-400 uppercase tracking-widest block font-bold mb-1">PROMO CODE</span>
              <span className="text-xl font-bold tracking-widest text-white selection:bg-emerald-500 selection:text-black">KEYZSTU20</span>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="mt-6 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-sm text-gray-300 hover:text-white font-display font-medium transition duration-200 cursor-pointer"
            >
              Continue Exploring
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
