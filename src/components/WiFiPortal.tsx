import React, { useState } from 'react';
import { CameraFeed, StoreSpecial } from '../types';
import { Wifi, CheckCircle2, ShieldCheck, Zap, Lock, Smartphone, ExternalLink, ArrowRight } from 'lucide-react';

interface WiFiPortalProps {
  cameras: CameraFeed[];
  specials: StoreSpecial[];
  onNavigateToSpecials: () => void;
  onNavigateToCams: () => void;
}

export const WiFiPortal: React.FC<WiFiPortalProps> = ({
  cameras,
  specials,
  onNavigateToSpecials,
  onNavigateToCams
}) => {
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [isConnecting, setIsConnecting] = useState<boolean>(false);

  const handleConnect = () => {
    setIsConnecting(true);
    setTimeout(() => {
      setIsConnecting(false);
      setIsConnected(true);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Captive Portal Simulated Frame */}
      <div className="rounded-3xl bg-slate-900 border border-cyan-800/60 shadow-2xl overflow-hidden">
        {/* Device Header Bar */}
        <div className="bg-slate-950 px-6 py-3 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <Wifi className={`w-4 h-4 ${isConnected ? 'text-emerald-400' : 'text-cyan-400'}`} />
            <span className="font-bold text-slate-200">SSID: PortStore_Free_WiFi_5G</span>
          </div>
          <span className="px-2 py-0.5 rounded bg-slate-900 text-[10px] font-mono text-cyan-300">
            Micro-Node: PN-01
          </span>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Main Welcome Message */}
          <div className="text-center max-w-xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-xs font-bold">
              <ShieldCheck className="w-4 h-4 text-cyan-400" /> Port Store Customer Hotspot
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Welcome to Port Store Free Wi-Fi
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              High-speed coastal internet powered by our on-site micro-node server. Check live bar crossing cams & today's store specials while you browse!
            </p>
          </div>

          {/* Connection Status Box */}
          {isConnected ? (
            <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 text-center space-y-3 animate-fade-in">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
              <h3 className="text-xl font-extrabold text-white">You are Connected!</h3>
              <p className="text-xs text-emerald-200 font-medium">
                1 Hour High-Speed Wi-Fi Session Active • 120 Mbps Bandwidth
              </p>

              <div className="pt-2 flex justify-center gap-3">
                <button
                  onClick={onNavigateToCams}
                  className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs shadow-md hover:bg-cyan-400 transition"
                >
                  View 3 Live Coastal Cams
                </button>
                <button
                  onClick={onNavigateToSpecials}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-200 font-bold text-xs hover:bg-slate-700 transition"
                >
                  Browse Store Specials
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Featured Live Cam & Deal Highlights inside Portal */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Live Cam Preview */}
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="flex justify-between items-center text-xs font-bold text-cyan-400">
                    <span>Live Bar Stream</span>
                    <span className="text-[10px] text-emerald-400 font-mono">LIVE HD</span>
                  </div>
                  <div className="aspect-video rounded-xl overflow-hidden relative">
                    <img
                      src={cameras[2]?.imageSrc}
                      alt="Bar Cam"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-slate-950/80 text-[10px] text-white font-mono">
                      Swell: {cameras[2]?.barSwell}
                    </div>
                  </div>
                </div>

                {/* Top Special Preview */}
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center text-xs font-bold text-amber-400">
                      <span>Today's Hot Deal</span>
                      <span className="text-[10px] text-emerald-400 font-mono">IN STORE</span>
                    </div>
                    <h4 className="text-sm font-bold text-white mt-2">{specials[0]?.title}</h4>
                    <p className="text-xs text-slate-300 mt-1 line-clamp-2">{specials[0]?.description}</p>
                  </div>

                  <div className="flex items-baseline justify-between mt-2 pt-2 border-t border-slate-800">
                    <span className="text-base font-extrabold text-emerald-400">{specials[0]?.specialPrice}</span>
                    <span className="text-xs text-slate-500 line-through">{specials[0]?.originalPrice}</span>
                  </div>
                </div>
              </div>

              {/* One-Click Connect Button */}
              <button
                onClick={handleConnect}
                disabled={isConnecting}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-black text-base shadow-2xl transition flex items-center justify-center gap-3"
              >
                {isConnecting ? (
                  <>
                    <Zap className="w-5 h-5 animate-spin text-slate-950" />
                    Connecting to Micro-Node...
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5 text-slate-950" />
                    Connect & Unlock 1-Hour Free Wi-Fi
                  </>
                )}
              </button>
            </div>
          )}

          {/* Wi-Fi Features Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center pt-4 border-t border-slate-800 text-xs">
            <div className="p-3 rounded-xl bg-slate-950/50">
              <Zap className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
              <h4 className="font-bold text-slate-200">5G Wi-Fi Speeds</h4>
              <p className="text-[11px] text-slate-400 mt-0.5">Ultra-low latency connection</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/50">
              <Lock className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
              <h4 className="font-bold text-slate-200">Zero Registration</h4>
              <p className="text-[11px] text-slate-400 mt-0.5">No lengthy forms or passwords</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/50">
              <Smartphone className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
              <h4 className="font-bold text-slate-200">Mobile Optimized</h4>
              <p className="text-[11px] text-slate-400 mt-0.5">Instant deal coupons on phone</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
