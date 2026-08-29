import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine,
  CartesianGrid
} from 'recharts';
import { Waves, ArrowUp, ArrowDown, ShieldCheck, Info, MapPin, RefreshCw, AlertTriangle } from 'lucide-react';
import { useTideData } from '../hooks/useTideData';

export const TideChart: React.FC = () => {
  const [selectedLocationId, setSelectedLocationId] = useState<string>('river_mouth');
  const [rangeHours, setRangeHours] = useState<number>(24);

  const { data, allLocations, loading, error, refetch } = useTideData(selectedLocationId, 30000);

  // Custom tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const p = payload[0].payload;
      return (
        <div className="p-3.5 rounded-xl bg-slate-950/95 border border-cyan-800/80 shadow-2xl text-xs space-y-1.5 backdrop-blur-md">
          <div className="flex items-center justify-between font-mono gap-3 text-slate-400">
            <span className="font-bold text-cyan-300">{p.timeLabel}</span>
            <span
              className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                p.safe
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                  : 'bg-rose-950 text-rose-300 border border-rose-800'
              }`}
            >
              {p.safe ? 'BAR SAFE (>1.5m)' : 'CAUTION / LOW'}
            </span>
          </div>

          <div className="flex items-baseline justify-between gap-4">
            <span className="text-slate-300">Tide Depth:</span>
            <span className="text-lg font-black text-white font-mono">{p.heightM} m</span>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-800">
            <span>Flow Velocity:</span>
            <span className="font-mono text-cyan-400 font-bold">{Math.abs(p.velocityKnots)} knots</span>
          </div>
        </div>
      );
    }
    return null;
  };

  const nextHighFormatted = data?.nextHighAt
    ? new Date(data.nextHighAt).toLocaleTimeString('en-NZ', { hour: '2-digit', minute: '2-digit' })
    : '--:--';

  const nextLowFormatted = data?.nextLowAt
    ? new Date(data.nextLowAt).toLocaleTimeString('en-NZ', { hour: '2-digit', minute: '2-digit' })
    : '--:--';

  const minutesToNextHigh = data?.nextHighAt
    ? Math.max(0, Math.floor((new Date(data.nextHighAt).getTime() - Date.now()) / 60000))
    : 0;

  const hoursToNextHigh = (minutesToNextHigh / 60).toFixed(1);

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-slate-900/90 border border-cyan-900/40 shadow-2xl space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              <Waves className="w-4 h-4" />
            </span>
            <h3 className="text-base sm:text-lg font-black text-white tracking-tight uppercase">
              Tide Oracle & Hydrodynamic Flow Engine
            </h3>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950 text-emerald-300 border border-emerald-800 font-bold">
              PHYSICS ENGINE ACTIVE
            </span>
          </div>
          <p className="text-xs text-slate-300 mt-1">
            Phase-propagated tidal modeling across ocean beach, river bar mouth, and upriver Holiday Park jetty nodes.
          </p>
        </div>

        {/* Location selector buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="bg-slate-950 p-1 rounded-xl border border-slate-800 flex flex-wrap gap-1 text-xs font-bold">
            <button
              onClick={() => setSelectedLocationId('sunset_beach')}
              className={`px-3 py-1.5 rounded-lg transition flex items-center gap-1 ${
                selectedLocationId === 'sunset_beach'
                  ? 'bg-cyan-500 text-slate-950 font-black shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <MapPin className="w-3 h-3" /> Sunset Beach
            </button>
            <button
              onClick={() => setSelectedLocationId('river_mouth')}
              className={`px-3 py-1.5 rounded-lg transition flex items-center gap-1 ${
                selectedLocationId === 'river_mouth'
                  ? 'bg-cyan-500 text-slate-950 font-black shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <MapPin className="w-3 h-3" /> River Mouth Bar
            </button>
            <button
              onClick={() => setSelectedLocationId('upriver')}
              className={`px-3 py-1.5 rounded-lg transition flex items-center gap-1 ${
                selectedLocationId === 'upriver'
                  ? 'bg-cyan-500 text-slate-950 font-black shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <MapPin className="w-3 h-3" /> Upriver Jetty
            </button>
          </div>

          <button
            onClick={() => refetch()}
            className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-cyan-400 hover:bg-slate-800 transition"
            title="Refresh Tide API"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Telemetry Cards Grid */}
      {data && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          {/* Depth Now */}
          <div className="p-3.5 rounded-2xl bg-slate-950/90 border border-cyan-500/30 text-center space-y-1">
            <div className="text-[10px] text-cyan-400 font-extrabold uppercase">Tide Depth Now</div>
            <div className="text-2xl font-black text-cyan-300 font-mono">{data.heightM} m</div>
            <div className="text-[10px] text-slate-400 font-mono">
              Mean: {data.meanLevelM}m • {data.locationNameMi}
            </div>
          </div>

          {/* Flow Direction & Velocity */}
          <div className="p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800 text-center space-y-1">
            <div className="text-[10px] text-slate-400 font-extrabold uppercase">Flow Velocity</div>
            <div
              className={`text-2xl font-black font-mono ${
                data.direction === 'flooding' ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {data.direction === 'flooding' ? '↗ FLOODING' : '↘ EBBING'}
            </div>
            <div className="text-[10px] text-slate-300 font-mono">
              {Math.abs(data.velocityKnots)} knots current
            </div>
          </div>

          {/* Next High */}
          <div className="p-3.5 rounded-2xl bg-slate-950/90 border border-amber-500/30 text-center space-y-1">
            <div className="text-[10px] text-amber-400 font-extrabold uppercase flex items-center justify-center gap-1">
              <ArrowUp className="w-3 h-3" /> Next High Tide
            </div>
            <div className="text-lg font-black text-amber-300 font-mono">{nextHighFormatted}</div>
            <div className="text-[10px] text-amber-500 font-mono font-bold">In ~{hoursToNextHigh} hrs</div>
          </div>

          {/* Bar Safety Status */}
          <div
            className={`p-3.5 rounded-2xl border text-center space-y-1 ${
              data.barCrossingSafe
                ? 'bg-emerald-950/30 border-emerald-500/40'
                : 'bg-rose-950/30 border-rose-500/40'
            }`}
          >
            <div
              className={`text-[10px] font-extrabold uppercase ${
                data.barCrossingSafe ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              Bar Crossing
            </div>
            <div
              className={`text-xl font-black font-mono ${
                data.barCrossingSafe ? 'text-emerald-300' : 'text-rose-300'
              }`}
            >
              {data.barCrossingSafe ? '✅ SAFE' : '⚠️ WAIT / SHALLOW'}
            </div>
            <div className="text-[10px] text-slate-400 font-mono">
              {data.barCrossingSafe ? 'Depth > 1.5m' : 'Low depth warning'}
            </div>
          </div>
        </div>
      )}

      {/* Main Recharts Area Chart */}
      {data && data.series && data.series.length > 0 && (
        <div className="w-full h-64 sm:h-72 pt-2 relative">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data.series} margin={{ top: 25, right: 15, left: -20, bottom: 5 }}>
              <defs>
                <linearGradient id="tideGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#0284c7" stopOpacity={0.02} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />

              <XAxis
                dataKey="timeLabel"
                stroke="#64748b"
                fontSize={10}
                fontFamily="monospace"
                tickLine={false}
                axisLine={{ stroke: '#334155' }}
              />

              <YAxis
                stroke="#64748b"
                fontSize={10}
                fontFamily="monospace"
                domain={[0, 3.0]}
                ticks={[0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0]}
                unit="m"
                tickLine={false}
                axisLine={{ stroke: '#334155' }}
              />

              <Tooltip content={<CustomTooltip />} />

              <ReferenceLine
                y={data.meanLevelM}
                stroke="#38bdf8"
                strokeDasharray="4 4"
                label={{
                  value: `Mean (${data.meanLevelM}m)`,
                  fill: '#0284c7',
                  fontSize: 10,
                  position: 'insideBottomRight'
                }}
              />

              <ReferenceLine
                y={1.5}
                stroke="#34d399"
                strokeDasharray="4 4"
                label={{
                  value: 'Safe Bar Threshold (1.5m)',
                  fill: '#34d399',
                  fontSize: 10,
                  position: 'top'
                }}
              />

              <Area
                type="monotone"
                dataKey="heightM"
                stroke="#22d3ee"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#tideGrad)"
                activeDot={{ r: 7, fill: '#38bdf8', stroke: '#0284c7', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Legend & Location Delay Notice */}
      <div className="flex flex-wrap items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-800 gap-2 font-mono">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-cyan-500/40 border border-cyan-400"></span>
            <span>Tide Height (m)</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
            <span>Safe Crossing (&gt;1.5m)</span>
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-cyan-400">
          <Info className="w-3.5 h-3.5" />
          <span>
            Phase Offset: Beach (0m), River Mouth (+18m), Upriver (+35m delay)
          </span>
        </div>
      </div>
    </div>
  );
};
