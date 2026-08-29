import React, { useState } from 'react';
import { TVProgram } from '../types';
import { Tv, Play, Radio, Calendar, Clock, Film, Award, Volume2, Maximize2, Share2 } from 'lucide-react';

interface FluidMotionTVProps {
  schedule: TVProgram[];
}

export const FluidMotionTV: React.FC<FluidMotionTVProps> = ({ schedule }) => {
  const [selectedProgram, setSelectedProgram] = useState<TVProgram>(schedule[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [showInStreamPromo, setShowInStreamPromo] = useState<boolean>(true);

  return (
    <div className="space-y-6">
      {/* Top Section */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-blue-800/40 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-extrabold text-xs uppercase tracking-widest mb-1">
            <Radio className="w-4 h-4 text-cyan-400 animate-pulse" /> Fluid Motion TV Coastal Network
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Local Store & Coastal Media Feed
          </h2>
          <p className="text-sm text-slate-300 mt-1 max-w-xl">
            Automated time-lapse sunset highlights, river tide updates, local community news, and co-branded Port Store TV exposures across regional screens.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-3.5 py-1.5 rounded-xl bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-bold text-xs flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping"></span>
            CH-104 COASTAL LIVE
          </span>
        </div>
      </div>

      {/* Main Player & Schedule Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main TV Broadcast Player (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-blue-900/50 shadow-2xl group">
            {/* Main Video Screen Container */}
            <img
              src={selectedProgram.thumbnail}
              alt={selectedProgram.title}
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover transition duration-500 ${
                isPlaying ? 'scale-105 brightness-105' : 'brightness-75'
              }`}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/60 pointer-events-none" />

            {/* Top Channel Badge */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-lg bg-blue-600 text-white font-extrabold text-xs tracking-wider flex items-center gap-1.5 shadow-lg">
                  <Tv className="w-3.5 h-3.5" /> FLUID MOTION TV
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md text-slate-300 text-xs font-mono">
                  {selectedProgram.category}
                </span>
              </div>

              <span className="px-3 py-1 rounded-lg bg-emerald-500 text-slate-950 font-black text-xs uppercase tracking-wider animate-pulse">
                {selectedProgram.time}
              </span>
            </div>

            {/* In-Stream Co-branded Store Advert Banner */}
            {showInStreamPromo && (
              <div className="absolute top-16 left-4 max-w-xs p-3 rounded-xl bg-slate-950/90 backdrop-blur-md border border-cyan-500/60 shadow-2xl space-y-1 animate-slide-in">
                <div className="flex items-center justify-between text-[10px] font-black uppercase text-amber-400">
                  <span>Port Store In-Video Promo</span>
                  <button onClick={() => setShowInStreamPromo(false)} className="text-slate-400 hover:text-white">
                    ✕
                  </button>
                </div>
                <p className="text-xs font-extrabold text-white">
                  🔥 Fisherman's Hot Pie & Coffee Combo $10.95
                </p>
                <p className="text-[11px] text-cyan-200">
                  Stop by Port Store on your way to the boat ramp today!
                </p>
              </div>
            )}

            {/* Play/Pause Overlay Toggle */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="absolute inset-0 flex items-center justify-center bg-slate-950/30 hover:bg-slate-950/20 transition group-hover:opacity-100 opacity-90"
            >
              <div className="w-16 h-16 rounded-full bg-cyan-500/90 text-slate-950 flex items-center justify-center font-bold shadow-2xl transform group-hover:scale-110 transition">
                {isPlaying ? <Film className="w-8 h-8 animate-spin" /> : <Play className="w-8 h-8 ml-1" />}
              </div>
            </button>

            {/* Bottom Live News Ticker */}
            <div className="absolute bottom-0 inset-x-0 bg-slate-950/95 border-t border-cyan-900/60 py-2 px-4 flex items-center gap-3 overflow-hidden text-xs">
              <span className="px-2 py-0.5 rounded bg-cyan-500 text-slate-950 font-black uppercase tracking-wider text-[10px] shrink-0">
                BREAKING
              </span>
              <div className="animate-marquee whitespace-nowrap text-slate-200 font-medium">
                🌊 Port Store Coastal Stream • River Mouth High Tide @ 2:14 PM (1.9m) • River Mouth Bar crossing swell 1.4m • Hot Bakery Pies & Barista Coffee now available at Port Store • Free Wi-Fi active for all store visitors •
              </div>
            </div>
          </div>

          {/* Program Title & Details */}
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-blue-900/40 space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-white">{selectedProgram.title}</h3>
              <span className="text-xs text-slate-400 font-mono">Duration: {selectedProgram.duration}</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{selectedProgram.description}</p>
          </div>
        </div>

        {/* Schedule & Channel Lineup (1 col) */}
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-blue-900/40 space-y-3">
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-cyan-400 flex items-center gap-2">
              <Calendar className="w-4 h-4" /> Network Broadcast Lineup
            </h3>

            <div className="space-y-2">
              {schedule.map((prog) => {
                const isSelected = prog.id === selectedProgram.id;
                return (
                  <button
                    key={prog.id}
                    onClick={() => {
                      setSelectedProgram(prog);
                      setIsPlaying(true);
                    }}
                    className={`w-full p-3 rounded-xl border text-left transition flex items-center gap-3 ${
                      isSelected
                        ? 'bg-blue-950/80 border-cyan-400 shadow-lg'
                        : 'bg-slate-950/60 hover:bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    <div className="w-16 h-12 rounded-lg overflow-hidden shrink-0 relative">
                      <img src={prog.thumbnail} alt={prog.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                      {prog.isLive && (
                        <div className="absolute top-1 left-1 px-1 rounded bg-emerald-500 text-slate-950 font-black text-[8px]">
                          LIVE
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-bold text-cyan-300">{prog.time}</span>
                        <span className="text-slate-400 font-mono text-[10px]">{prog.duration}</span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-100 truncate mt-0.5">{prog.title}</h4>
                      <p className="text-[10px] text-slate-400 truncate">{prog.category}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Fluid Motion TV Mobile Unit Showcase */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950 border border-indigo-900/50 space-y-2 text-xs">
            <div className="flex items-center gap-2 text-amber-400 font-extrabold">
              <Award className="w-4 h-4" /> Mobile Broadcast Unit Integration
            </div>
            <p className="text-slate-300">
              Co-branded broadcast trucks & drone streams covering local fishing tournaments, river boat rallies, and holiday beach events.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
