import { useState, useEffect } from 'react';
import { X, Flame, Sparkles } from 'lucide-react';

interface UrgencyRibbonProps {
  onDismiss: (height: number) => void;
}

export default function UrgencyRibbon({ onDismiss }: UrgencyRibbonProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Notify parent about initial height if visible
    if (!visible) {
      onDismiss(0);
    } else {
      onDismiss(40);
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="bg-gradient-to-r from-amber-600 via-purple-700 to-indigo-700 h-10 flex items-center justify-center px-4 relative z-50 overflow-hidden shadow-md">
      {/* Decorative pulse glow */}
      <div className="absolute inset-0 bg-white/5 animate-pulse pointer-events-none"></div>

      <div className="flex items-center gap-2 max-w-7xl mx-auto text-center">
        <Flame className="w-4 h-4 text-amber-300 animate-bounce shrink-0" />
        <span className="font-display font-medium text-[11px] sm:text-xs tracking-wider text-white uppercase">
          Limited slots this month – Only 3 slots left!{' '}
          <span className="text-amber-300 font-bold underline cursor-pointer hover:text-white transition decoration-wavy" onClick={() => {
            const el = document.getElementById('booking');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}>
            Book your session today
          </span>
        </span>
        <Sparkles className="w-3.5 h-3.5 text-amber-200 animate-pulse hidden sm:inline" />
      </div>

      <button
        onClick={() => setVisible(false)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white hover:bg-white/10 p-1 rounded-full transition-colors"
        aria-label="Dismiss banner"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
