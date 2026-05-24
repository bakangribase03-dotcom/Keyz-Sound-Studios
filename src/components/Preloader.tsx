import { useEffect, useState } from 'react';
import { Sparkles, Disc } from 'lucide-react';

export default function Preloader() {
  const [show, setShow] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Increment progress bar mimicking high-quality DSP loading sequence
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setShow(false), 300);
          return 100;
        }
        return prev + Math.floor(Math.random() * 25) + 5;
      });
    }, 70);

    return () => clearInterval(interval);
  }, []);

  if (!show) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#090909] transition-opacity duration-500 ease-out ${
        progress >= 100 ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center max-w-xs px-6">
        {/* Glow behind the spinning vinyl disc */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-purple-900/10 blur-2xl animate-pulse"></div>

        <div className="relative mb-6">
          <Disc className="w-16 h-16 text-purple-500 animate-spin" strokeWidth={1.5} />
          <Sparkles className="absolute -top-1 -right-1 w-6 h-6 text-amber-400 animate-pulse" />
        </div>

        <h1 className="font-display text-2xl font-bold tracking-widest text-white text-center mb-1">
          KEYZ SOUND
        </h1>
        <p className="font-mono text-[9px] text-purple-400 uppercase tracking-[0.3em] font-medium mb-6">
          Acoustic Engineering Core
        </p>

        {/* Loading Bar */}
        <div className="w-full h-[3px] bg-white/5 rounded-full overflow-hidden mb-2">
          <div
            className="h-full bg-gradient-to-r from-purple-600 via-pink-500 to-emerald-400 transition-all duration-200 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <div className="flex justify-between w-full font-mono text-[10px] text-gray-400">
          <span>INITIALIZING DAWS</span>
          <span>{Math.min(100, progress)}%</span>
        </div>
      </div>
    </div>
  );
}
