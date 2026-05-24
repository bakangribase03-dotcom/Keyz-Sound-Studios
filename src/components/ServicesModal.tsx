import { X, Check, ArrowRight, ShieldCheck } from 'lucide-react';
import { Service } from '../data';

interface ServicesModalProps {
  service: Service | null;
  onClose: () => void;
  onBookClick: (serviceTitle: string) => void;
}

export default function ServicesModal({ service, onClose, onBookClick }: ServicesModalProps) {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Background layer click away action */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      ></div>

      {/* Main Glass Dialog */}
      <div className="relative w-full max-w-2xl bg-[#131313] border border-white/12 rounded-3xl overflow-hidden shadow-2xl relative z-10 max-h-[90vh] flex flex-col transform transition-all animate-in fade-in zoom-in-95 duration-200">
        
        {/* Diagonal high energy ambient purple line */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-purple-600 via-pink-500 to-emerald-400"></div>

        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 pb-4 border-b border-white/5 relative">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-purple-400">Studio Package Details</span>
            <h3 className="font-display font-bold text-xl md:text-2xl text-white mt-1">{service.title}</h3>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 transition-all"
            aria-label="Close details modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scroll Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          <div>
            <p className="text-purple-300 font-medium font-sans text-sm md:text-base leading-relaxed italic">
              "{service.tagline}"
            </p>
            <p className="text-gray-300 mt-3 text-sm md:text-base leading-relaxed">
              {service.detailedDesc}
            </p>
          </div>

          {/* Pricing indicator badge panel */}
          <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span className="font-mono text-[10px] text-purple-400 uppercase tracking-widest block">Standard Baseline Rates</span>
              <span className="font-display text-2xl font-bold text-amber-400">{service.priceFrom}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-400 font-mono">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> NO HIDDEN SURCHARGES
            </div>
          </div>

          {/* Included Features Set Checklist */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-widest text-white mb-4">
              What Is Included In Every Session
            </h4>
            <ul className="grid grid-cols-1 gap-3.5">
              {service.packages.map((pkg, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-gray-300">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-emerald-400" />
                  </div>
                  <span>{pkg}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Modal Action Footer buttons */}
        <div className="p-6 bg-black/40 border-t border-white/5 flex flex-col sm:flex-row gap-3 items-center justify-between">
          <p className="text-[11px] text-gray-500 font-mono max-w-xs text-center sm:text-left">
            *Custom quotes generated for full album rollouts & complex master requirements.
          </p>
          <button 
            onClick={() => {
              onBookClick(service.title);
              onClose();
            }}
            className="w-full sm:w-auto px-6 py-3 rounded-full font-display font-semibold text-sm bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-lg shadow-purple-950/30 transform hover:scale-[1.03] transition-all flex items-center justify-center gap-2 cursor-pointer border border-purple-400/20"
          >
            Select & Book This Service <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
