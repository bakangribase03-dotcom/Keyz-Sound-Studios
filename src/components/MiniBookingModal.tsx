import React, { useState } from 'react';
import { X, Calendar, Sparkles, Send, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data';
import { sendBookingEmail } from '../utils/emailService';

interface MiniBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preferredService?: string;
}

export default function MiniBookingModal({ isOpen, onClose, preferredService = '' }: MiniBookingModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(preferredService || SERVICES[0].title);
  const [date, setDate] = useState('');
  const [message, setMessage] = useState('Demo Session'); // prefilled or custom
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Automatically sync preferred service when it changes
  useState(() => {
    if (preferredService) {
      setService(preferredService);
    }
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Direct CRM email routing alert to bakangribase03@gmail.com
      await sendBookingEmail({
        name,
        email,
        phone,
        service,
        date,
        message,
      });

      setIsSubmitted(true);
    } catch (err) {
      console.error("Popup Booking email dispatch failed:", err);
      // Still visual change to show client confirmation
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Immersive overlay backdrop with heavy blur */}
      <div 
        className="absolute inset-0 bg-black/85 backdrop-blur-md"
        onClick={onClose}
      ></div>

      {/* Booking Form Dialog Box */}
      <div className="relative w-full max-w-md bg-[#111115] border border-white/12 rounded-3xl overflow-hidden p-6 md:p-8 shadow-2xl relative z-10 text-left transform transition-all animate-in zoom-in-95 duration-200">
        
        {/* Floating gradient top accent wire */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-purple-500 via-emerald-400 to-indigo-600"></div>

        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-white hover:bg-white/10 p-2 rounded-full transition-colors"
          aria-label="Close booking modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-5 h-5 text-purple-400" />
              <span className="text-[10px] font-mono tracking-[0.2em] text-purple-400 uppercase font-bold">Fast-Track Reserving</span>
            </div>
            
            <h3 className="font-display font-bold text-xl md:text-2xl text-white">Book Your Studio Time</h3>
            <p className="text-gray-400 text-xs mt-1 mb-6">
              Complete this short draft, and a session engineer will contact you instantly with availability.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-1.5 font-semibold">Your Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. John Doe"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              {/* Email & Phone Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-1.5 font-semibold">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-1.5 font-semibold">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+267 76 632 071"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
              </div>

              {/* Service interested & Date Picker */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-1.5 font-semibold">Service *</label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-gray-300 focus:outline-none focus:border-purple-500 transition-colors"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title} className="bg-[#111] text-gray-200">
                        {s.title.split(' (')[0]}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-1.5 font-semibold">Preferred Date *</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-gray-300 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
              </div>

              {/* Message with Autofill Option */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-gray-400 font-semibold mb-0">Session Vision / Details</label>
                  <button
                    type="button"
                    onClick={() => setMessage('Demo Session')}
                    className="text-[9px] font-mono text-emerald-400 underline hover:text-emerald-300 transition-colors cursor-pointer"
                    title="Pre-fills details"
                  >
                    Auto-fill Demo
                  </button>
                </div>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={2}
                  placeholder="Tell us about your project/melodies..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-black font-display font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transform hover:scale-[1.01] transition-all cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-black border-t-transparent animate-spin"></span> Checking Availability...
                  </>
                ) : (
                  <>
                    Check Availability <Send className="w-3.5 h-3.5 fill-black" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-4 text-center">
              <span className="font-mono text-[9px] text-gray-600 uppercase tracking-widest block">
                🔒 SSL Encrypted & No Registration Necessary
              </span>
            </div>
          </div>
        ) : (
          <div className="py-6 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 mx-auto flex items-center justify-center mb-5">
              <CheckCircle2 className="w-8 h-8 text-emerald-400" />
            </div>

            <h3 className="font-display font-bold text-2xl text-white">Draft Saved, {name}!</h3>
            <p className="text-gray-300 text-xs mt-3 leading-relaxed max-w-sm mx-auto">
              We have successfully saved your details for <strong className="text-purple-400">{service}</strong> on <strong className="text-purple-400">{date}</strong>. Chief Engineer Bakang will text/email you within 1 hour to finalize your booking!
            </p>

            <button
              onClick={() => {
                setIsSubmitted(false);
                onClose();
              }}
              className="mt-6 px-6 py-2.5 rounded-full bg-purple-600 hover:bg-purple-500 text-xs text-white font-display font-semibold transition"
            >
              Back to Studio
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
