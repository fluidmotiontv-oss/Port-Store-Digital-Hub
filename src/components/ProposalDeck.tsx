import React, { useState } from 'react';
import { PROPOSAL_MATRIX } from '../data/initialData';
import {
  FileText,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Radio,
  Tv,
  Camera,
  Tag,
  Wifi,
  Users,
  TrendingUp,
  Award,
  ChevronRight,
  Sparkles,
  DollarSign
} from 'lucide-react';

export const ProposalDeck: React.FC = () => {
  const [dailyViewersInput, setDailyViewersInput] = useState<number>(450);

  // Interactive ROI calculations
  const monthlyCameraChecks = dailyViewersInput * 30;
  const estimatedStoreImpressions = Math.floor(monthlyCameraChecks * 1.8);
  const estimatedRepeatFootTraffic = Math.floor(dailyViewersInput * 0.22 * 30);
  const estimatedMonthlySpecialsRevenue = Math.floor(estimatedRepeatFootTraffic * 12.5);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Deck Header */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-slate-950 via-cyan-950 to-blue-950 border border-cyan-800/60 shadow-2xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/20 text-xs font-black uppercase tracking-widest">
            <Award className="w-4 h-4 text-amber-400" /> Executive Partnership Proposal
          </div>
          <span className="text-xs text-slate-400 font-mono">PORT STORE SMART HUB • Page 1 of 2</span>
        </div>

        <div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            PORT STORE DIGITAL HUB
          </h1>
          <p className="text-lg font-bold text-cyan-300 mt-1">
            Partnership Proposal: Live Cams, Daily Specials & Local Media Portal
          </p>
          <p className="text-xs text-slate-300 mt-2 max-w-2xl leading-relaxed">
            Presented by <strong className="text-white">FLUID MOTION TV NETWORK</strong> • Zero-Cost Digital Infrastructure & Anchor Node Program
          </p>
        </div>
      </div>

      {/* 1. THE VISION */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-cyan-900/40 space-y-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 flex items-center justify-center font-black text-lg">
            1
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">THE VISION</h2>
        </div>

        <p className="text-sm text-slate-200 leading-relaxed font-medium">
          As the central store serving the local community and visitors, the Port Store has a unique opportunity to become the premier digital hub for the region. By installing a local micro-node and integrating a 3-camera coastal stream network, we will drive high-volume daily repeat engagement straight to your store's promotional portal.
        </p>
      </div>

      {/* 2. WHAT THE PORT STORE GETS */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-cyan-900/40 space-y-6 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 flex items-center justify-center font-black text-lg">
            2
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">WHAT THE PORT STORE GETS</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card A */}
          <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-cyan-400 font-extrabold text-sm uppercase tracking-wider">
              <Camera className="w-4 h-4" /> A. Live 3-Camera Coastal Feed
            </div>
            <ul className="space-y-2 text-xs text-slate-300 font-medium">
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 font-bold">•</span>
                <span><strong>Cam 1 (Up River):</strong> Mounted at the shop to capture river craft & tides.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 font-bold">•</span>
                <span><strong>Cam 2 (The Reserve):</strong> Point/bend stream for holidaymakers.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 font-bold">•</span>
                <span><strong>Cam 3 (River Mouth):</strong> Real-time ocean swell & bar crossing conditions.</span>
              </li>
            </ul>
          </div>

          {/* Card B */}
          <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-extrabold text-sm uppercase tracking-wider">
              <Tag className="w-4 h-4" /> B. Digital Specials Portal
            </div>
            <ul className="space-y-2 text-xs text-slate-300 font-medium">
              <li className="flex items-start gap-2">
                <span className="text-amber-400 font-bold">•</span>
                <span>Instant mobile interface for customers checking weather/cams.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-400 font-bold">•</span>
                <span>Highlight weekly specials, hot pies, coffee, bait, and local deals.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-400 font-bold">•</span>
                <span>Zero tech maintenance required from store staff.</span>
              </li>
            </ul>
          </div>

          {/* Card C */}
          <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-extrabold text-sm uppercase tracking-wider">
              <Users className="w-4 h-4" /> C. Customer Engagement
            </div>
            <ul className="space-y-2 text-xs text-slate-300 font-medium">
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">•</span>
                <span>Surfers, boaties, and campers check the cams daily on their phones.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">•</span>
                <span>Every camera check places your daily store deals front-and-centre.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">•</span>
                <span>Free Wi-Fi portal branding for customers on-site.</span>
              </li>
            </ul>
          </div>

          {/* Card D */}
          <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-blue-400 font-extrabold text-sm uppercase tracking-wider">
              <Tv className="w-4 h-4" /> D. Fluid Motion TV Exposure
            </div>
            <ul className="space-y-2 text-xs text-slate-300 font-medium">
              <li className="flex items-start gap-2">
                <span className="text-blue-400 font-bold">•</span>
                <span>Featured local store spot across the broader network channel.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 font-bold">•</span>
                <span>Automated time-lapse highlights of sunsets and river tides.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 font-bold">•</span>
                <span>Co-branding opportunity with mobile broadcast units.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 3. HOW IT WORKS (ZERO-FRICTION SETUP) */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-cyan-900/40 space-y-6 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 flex items-center justify-center font-black text-lg">
            3
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            HOW IT WORKS (ZERO-FRICTION SETUP)
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-200">
            <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[11px]">
              <tr>
                <th className="p-3.5 rounded-l-xl">Component</th>
                <th className="p-3.5">Store Requirement</th>
                <th className="p-3.5 rounded-r-xl">Our Management</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 font-medium">
              {PROPOSAL_MATRIX.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-950/40 transition">
                  <td className="p-3.5 font-bold text-cyan-300">{row.component}</td>
                  <td className="p-3.5 text-amber-300/90">{row.storeReq}</td>
                  <td className="p-3.5 text-slate-200 font-normal">{row.ourManagement}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* PARTNERSHIP MODEL */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-cyan-950 via-slate-900 to-emerald-950 border border-emerald-500/40 space-y-4 shadow-xl">
        <div className="flex items-center gap-2 text-emerald-400 font-extrabold text-sm uppercase tracking-wider">
          <ShieldCheck className="w-5 h-5" /> Partnership Model & Commercial Terms
        </div>
        <p className="text-sm text-slate-100 leading-relaxed font-medium">
          We build and maintain the entire digital infrastructure, camera network, and media portal at <strong>no charge to the store</strong>. In exchange, the Port Store serves as our primary local network hub and anchor node, giving your business maximum visibility across the entire regional network and integrated advertising platform.
        </p>
      </div>

      {/* Interactive ROI & Store Traffic Projection Simulator */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-cyan-900/40 space-y-6 shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-cyan-400" /> Interactive Store Traffic & Revenue Projection
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              Adjust estimated daily camera checkers to project repeat foot traffic & store specials impact:
            </p>
          </div>
        </div>

        {/* Slider Input */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold">
            <span className="text-slate-300">Estimated Daily Coastal Stream Checkers:</span>
            <span className="text-cyan-400 text-sm font-black">{dailyViewersInput} surfers / boaties / day</span>
          </div>
          <input
            type="range"
            min={100}
            max={2000}
            step={50}
            value={dailyViewersInput}
            onChange={(e) => setDailyViewersInput(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>

        {/* Projected Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-xs text-slate-400 font-medium">Monthly Camera Impressions</span>
            <div className="text-2xl font-black text-cyan-300">{monthlyCameraChecks.toLocaleString()}</div>
            <span className="text-[10px] text-slate-500">Every view exposes daily deals</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400 font-medium">Est. Repeat Store Foot Traffic</div>
            <div className="text-2xl font-black text-emerald-400">+{estimatedRepeatFootTraffic.toLocaleString()} visits/mo</div>
            <span className="text-[10px] text-slate-500">22% conversion from phone check</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400 font-medium">Est. Incremental Specials Revenue</div>
            <div className="text-2xl font-black text-amber-400">${estimatedMonthlySpecialsRevenue.toLocaleString()} /mo</div>
            <span className="text-[10px] text-slate-500">Avg pie + coffee + bait sale</span>
          </div>
        </div>
      </div>
    </div>
  );
};
