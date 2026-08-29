import React from 'react';
import { ActiveTab } from '../types';
import { Camera, Tag, Tv, Wifi, Cpu, FileText, Sparkles, Radio } from 'lucide-react';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenAIAdvisor: () => void;
  liveViewersTotal: number;
  nodeOnline: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenAIAdvisor,
  liveViewersTotal,
  nodeOnline
}) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-900/60 backdrop-blur-md border-b border-slate-800 text-slate-100 shadow-2xl">
      {/* Top Telemetry & Branding Bar */}
      <div className="px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 bg-slate-950/80">
        {/* Left Branding */}
        <div className="flex items-center gap-4 cursor-pointer" onClick={() => setActiveTab('cams')}>
          <div className="w-10 h-10 bg-cyan-500 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/20 font-black text-slate-950 text-lg">
            <svg className="w-6 h-6 text-slate-950" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z" />
              <path d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tighter uppercase leading-none">
              Port Store <span className="text-cyan-500">Smart Hub</span>
            </h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1 font-mono">
              Fluid Motion TV Network • Node 042 (PN-01)
            </p>
          </div>
        </div>

        {/* Right Telemetry Widget */}
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="text-right hidden sm:block">
            <p className="text-[10px] text-slate-500 uppercase font-bold">Current Conditions</p>
            <p className="text-sm sm:text-base font-mono text-cyan-400">22.4°C • 1.2m SE Swell</p>
          </div>

          <div className="h-8 w-[1px] bg-slate-800 hidden sm:block"></div>

          <div className="flex flex-col items-end">
            <span className="flex items-center gap-2 text-[10px] font-bold text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              SYSTEM ONLINE ({liveViewersTotal} LIVE)
            </span>
            <span className="text-[10px] text-slate-500 uppercase font-mono">Free Wi-Fi Active</span>
          </div>

          {/* AI Advisor Mobile Icon */}
          <button
            onClick={onOpenAIAdvisor}
            className="md:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500 text-slate-950 text-xs font-bold shadow-md active:scale-95 transition"
          >
            <Sparkles className="w-3.5 h-3.5" />
            AI Advisor
          </button>
        </div>
      </div>

      {/* Navigation Toolbar Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-2 overflow-x-auto scrollbar-none">
        <nav className="flex items-center gap-1.5 min-w-max">
          <button
            onClick={() => setActiveTab('cams')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-extrabold uppercase tracking-wide transition whitespace-nowrap ${
              activeTab === 'cams'
                ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Camera className="w-4 h-4" />
            Live Coastal Cams
          </button>

          <button
            onClick={() => setActiveTab('specials')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-extrabold uppercase tracking-wide transition whitespace-nowrap ${
              activeTab === 'specials'
                ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Tag className="w-4 h-4" />
            Weekly Specials
          </button>

          <button
            onClick={() => setActiveTab('tv')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-extrabold uppercase tracking-wide transition whitespace-nowrap ${
              activeTab === 'tv'
                ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Tv className="w-4 h-4" />
            Fluid Motion TV
          </button>

          <button
            onClick={() => setActiveTab('wifi')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-extrabold uppercase tracking-wide transition whitespace-nowrap ${
              activeTab === 'wifi'
                ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Wifi className="w-4 h-4" />
            Free Wi-Fi Portal
          </button>

          <button
            onClick={() => setActiveTab('node')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-extrabold uppercase tracking-wide transition whitespace-nowrap ${
              activeTab === 'node'
                ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Cpu className="w-4 h-4" />
            Micro-Node
          </button>

          <button
            onClick={() => setActiveTab('proposal')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-extrabold uppercase tracking-wide transition whitespace-nowrap ${
              activeTab === 'proposal'
                ? 'bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/20'
                : 'text-amber-300 hover:bg-amber-500/10'
            }`}
          >
            <FileText className="w-4 h-4" />
            Proposal Deck
          </button>
        </nav>

        {/* Desktop AI Advisor Button */}
        <button
          onClick={onOpenAIAdvisor}
          className="hidden md:flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:brightness-110 text-slate-950 font-black text-xs uppercase tracking-wider shadow-md active:scale-95 transition shrink-0"
        >
          <Sparkles className="w-4 h-4 text-slate-950" />
          AI Coastal Advisor
        </button>
      </div>
    </header>
  );
};
