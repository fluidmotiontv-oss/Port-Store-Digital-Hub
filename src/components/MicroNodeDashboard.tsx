import React, { useState, useEffect } from 'react';
import { NodeTelemetry } from '../types';
import { Cpu, Server, HardDrive, Wifi, Activity, RefreshCw, CheckCircle, ShieldAlert, Zap, Radio } from 'lucide-react';

export const MicroNodeDashboard: React.FC = () => {
  const [telemetry, setTelemetry] = useState<NodeTelemetry | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const fetchNodeStatus = async () => {
    setRefreshing(true);
    try {
      const res = await fetch('/api/node-status');
      const data = await res.json();
      setTelemetry(data);
    } catch (err) {
      console.error('Failed to fetch node status:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchNodeStatus();
    const interval = setInterval(fetchNodeStatus, 8000);
    return () => clearInterval(interval);
  }, []);

  if (loading && !telemetry) {
    return (
      <div className="p-12 text-center text-slate-400 space-y-3">
        <Activity className="w-8 h-8 text-cyan-400 mx-auto animate-spin" />
        <p className="text-sm font-semibold">Connecting to Local Store Micro-Node (PN-PORTSTORE-01)...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-950 via-slate-900 to-cyan-950 border border-cyan-800/40 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-extrabold text-xs uppercase tracking-widest mb-1">
            <Server className="w-4 h-4" /> Hardware Telemetry & Micro-Node Admin
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Local Server Node Monitor
          </h2>
          <p className="text-sm text-slate-300 mt-1 max-w-xl">
            Compact Linux micro-node hosted on store shelf managing 3x RTSP coastal camera feeds, local NVMe video caching, and high-speed customer Wi-Fi portal routing.
          </p>
        </div>

        <button
          onClick={fetchNodeStatus}
          disabled={refreshing}
          className="px-4 py-2.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-bold text-xs transition flex items-center gap-2"
        >
          <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          Refresh Hardware Diagnostics
        </button>
      </div>

      {/* Main Metrics Cards */}
      {telemetry && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
            <div className="flex justify-between items-center text-xs text-slate-400">
              <span className="flex items-center gap-1.5 font-bold">
                <CheckCircle className="w-4 h-4 text-emerald-400" /> Node Status
              </span>
              <span className="font-mono text-[10px] text-emerald-400 bg-emerald-950 px-1.5 py-0.5 rounded">
                ONLINE
              </span>
            </div>
            <div className="text-lg font-black text-white">{telemetry.status}</div>
            <p className="text-[11px] text-slate-400">Uptime: {telemetry.uptime}</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
            <div className="flex justify-between items-center text-xs text-slate-400">
              <span className="flex items-center gap-1.5 font-bold">
                <Cpu className="w-4 h-4 text-cyan-400" /> CPU Load & Temp
              </span>
              <span className="font-mono text-[10px] text-cyan-400 bg-cyan-950 px-1.5 py-0.5 rounded">
                {telemetry.cpuTemp}
              </span>
            </div>
            <div className="text-lg font-black text-white">{telemetry.cpuUsage}</div>
            <p className="text-[11px] text-slate-400">ARM 8-Core Micro-Server</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
            <div className="flex justify-between items-center text-xs text-slate-400">
              <span className="flex items-center gap-1.5 font-bold">
                <HardDrive className="w-4 h-4 text-amber-400" /> Local NVMe Cache
              </span>
              <span className="font-mono text-[10px] text-amber-400 bg-amber-950 px-1.5 py-0.5 rounded">
                SSD
              </span>
            </div>
            <div className="text-base font-black text-white">{telemetry.localCacheUsed}</div>
            <p className="text-[11px] text-slate-400">Time-lapse & local buffer</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
            <div className="flex justify-between items-center text-xs text-slate-400">
              <span className="flex items-center gap-1.5 font-bold">
                <Wifi className="w-4 h-4 text-indigo-400" /> Active Wi-Fi Clients
              </span>
              <span className="font-mono text-[10px] text-indigo-400 bg-indigo-950 px-1.5 py-0.5 rounded">
                5G AP
              </span>
            </div>
            <div className="text-lg font-black text-white">{telemetry.wiFiPortalClients} Users</div>
            <p className="text-[11px] text-slate-400">Port Store Free Wi-Fi</p>
          </div>
        </div>
      )}

      {/* RTSP Stream Status Table */}
      {telemetry && (
        <div className="p-6 rounded-3xl bg-slate-900/90 border border-cyan-900/40 space-y-4">
          <h3 className="text-sm uppercase font-extrabold tracking-wider text-cyan-400 flex items-center gap-2">
            <Radio className="w-4 h-4" /> RTSP Camera Stream Network Diagnostics
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[10px]">
                <tr>
                  <th className="p-3 rounded-l-lg">Camera ID</th>
                  <th className="p-3">Stream Name</th>
                  <th className="p-3">Encoder Mode</th>
                  <th className="p-3">Bitrate</th>
                  <th className="p-3 rounded-r-lg">Latency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-medium">
                {telemetry.cameras.map((cam) => (
                  <tr key={cam.id} className="hover:bg-slate-950/40 transition">
                    <td className="p-3 font-mono text-cyan-400 font-bold uppercase">{cam.id}</td>
                    <td className="p-3 text-white font-bold">{cam.name}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-mono text-[10px]">
                        {cam.status}
                      </span>
                    </td>
                    <td className="p-3 font-mono">{cam.bitrate}</td>
                    <td className="p-3 font-mono text-cyan-300">{cam.latency}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Zero Friction Setup Specifications Card */}
      <div className="p-6 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 space-y-3">
        <h3 className="text-sm font-extrabold text-amber-400 flex items-center gap-2">
          <Zap className="w-4 h-4" /> Zero-Maintenance Guarantee for Store Staff
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed">
          The Linux micro-node is fully pre-configured, auto-healing, and remotely maintained by Fluid Motion TV engineers. Store staff never need to touch software, configure IP addresses, or manage video buffers.
        </p>
      </div>
    </div>
  );
};
