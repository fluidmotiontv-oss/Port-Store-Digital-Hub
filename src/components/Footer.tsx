import React from 'react';
import { ActiveTab } from '../types';
import { MapPin, Phone, Clock, Radio, ShieldAlert, Heart } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="bg-slate-950 border-t border-cyan-900/40 text-slate-400 text-xs mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: Store Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-cyan-500 text-slate-950 font-black flex items-center justify-center text-sm">
                PS
              </div>
              <span className="font-extrabold text-white text-base tracking-tight">
                PORT STORE <span className="text-cyan-400">DIGITAL HUB</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed text-xs">
              Serving the coastal region with fresh hot food, barista coffee, ice, gas, local bait & tackle, and live 3-camera coastal stream monitoring.
            </p>
            <p className="text-[11px] text-cyan-300 font-medium">
              Powered by Fluid Motion TV Network Micro-Node.
            </p>
          </div>

          {/* Col 2: Store Info & Location */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-200 uppercase tracking-wider text-xs">Port Store Location</h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>100 Coastal Esplanade, River Mouth Wharf</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>(08) 9800 4220</span>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>Mon - Sun: 5:30 AM - 7:00 PM</span>
              </div>
            </div>
          </div>

          {/* Col 3: Maritime & Safety Channel */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-200 uppercase tracking-wider text-xs">Maritime Safety & Radio</h4>
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
              <div className="flex items-center gap-1.5 text-amber-400 font-bold text-xs">
                <Radio className="w-4 h-4" /> Coast Guard VHF
              </div>
              <p className="text-[11px] text-slate-300">
                Primary Distress: <strong>VHF Ch 16</strong> • Repeaters: <strong>Ch 88 / 21</strong>
              </p>
              <p className="text-[10px] text-slate-400">
                Always log your trip with local sea rescue before bar crossing!
              </p>
            </div>
          </div>

          {/* Col 4: Quick Navigation */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-200 uppercase tracking-wider text-xs">Portal Sections</h4>
            <div className="flex flex-col space-y-1.5 text-xs">
              <button onClick={() => setActiveTab('cams')} className="text-left text-slate-400 hover:text-cyan-400 transition">
                • 3-Camera Coastal Stream
              </button>
              <button onClick={() => setActiveTab('specials')} className="text-left text-slate-400 hover:text-cyan-400 transition">
                • Digital Weekly Specials Portal
              </button>
              <button onClick={() => setActiveTab('tv')} className="text-left text-slate-400 hover:text-cyan-400 transition">
                • Fluid Motion TV Broadcast
              </button>
              <button onClick={() => setActiveTab('wifi')} className="text-left text-slate-400 hover:text-cyan-400 transition">
                • Store Free Wi-Fi Hotspot
              </button>
              <button onClick={() => setActiveTab('proposal')} className="text-left text-amber-400 hover:underline transition">
                • Partnership Proposal Deck
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
          <div>© 2026 Port Store & Fluid Motion TV Network. All rights reserved.</div>
          <div className="flex items-center gap-1">
            Built for local coastal communities with <Heart className="w-3 h-3 text-rose-500" />
          </div>
        </div>
      </div>

      {/* Immersive UI Bottom Telemetry Status Bar */}
      <div className="bg-slate-900 border-t border-slate-800 px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between text-[10px] font-mono tracking-wider text-slate-500 gap-2">
        <div className="flex flex-wrap items-center gap-2 sm:gap-4">
          <span className="text-cyan-400 font-bold">TIDE: HIGH @ 14:32 (+1.4m)</span>
          <span className="text-slate-700 hidden sm:inline">|</span>
          <span className="text-slate-300">WIND: 12KT NE</span>
          <span className="text-slate-700 hidden sm:inline">|</span>
          <span className="text-slate-300">TEMP: 24°C</span>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <span className="text-cyan-400 font-extrabold uppercase">PORT STORE SMART HUB PARTNERSHIP</span>
          <span className="text-slate-700 hidden sm:inline">|</span>
          <span className="text-slate-500">V2.4.1-STABLE</span>
        </div>
      </div>
    </footer>
  );
};
