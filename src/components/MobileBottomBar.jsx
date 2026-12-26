import React from 'react';
import { Phone, Scissors } from 'lucide-react';
import { SALON_INFO } from '../data/salonInfo';
import { audioManager } from '../utils/audioManager';

export default function MobileBottomBar({ onOpenBooking }) {
  return (
    <aside
      aria-label="Mobile quick actions"
      className="sm:hidden fixed bottom-3 inset-x-3 z-40 transition-all duration-500"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="bg-[#091211]/95 backdrop-blur-xl border border-[#D4AF37]/38 rounded-2xl p-2 shadow-[0_12px_40px_rgba(0,0,0,0.9)] flex items-center justify-between gap-2">
        <a
          href={`tel:${SALON_INFO.phoneRaw}`}
          onClick={() => audioManager.playClick()}
          className="flex-1 py-3 px-3 rounded-xl border border-[#D4AF37]/32 bg-[#0f1f1c] text-[#F4E295] flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider active:scale-95 transition-transform"
        >
          <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Call Salon</span>
        </a>

        <button
          onClick={() => {
            audioManager.playScissorSnip();
            onOpenBooking();
          }}
          className="flex-1 py-3 px-3 rounded-xl btn-gold text-[#060808] flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider active:scale-95 transition-transform"
        >
          <Scissors className="w-3.5 h-3.5 text-black" />
          <span>Book Visit</span>
        </button>
      </div>
    </aside>
  );
}
