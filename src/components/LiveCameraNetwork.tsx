import React, { useState, useEffect, useRef } from 'react';
import { CameraFeed, StoreSpecial } from '../types';
import { toggleAmbientAudio } from '../utils/audioSynthesizer';
import { TideChart } from './TideChart';
import {
  Camera,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Download,
  AlertTriangle,
  CheckCircle,
  Wind,
  Thermometer,
  Compass,
  ArrowUpRight,
  Eye,
  Sliders,
  Sparkles,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Tag
} from 'lucide-react';

interface LiveCameraNetworkProps {
  cameras: CameraFeed[];
  specials: StoreSpecial[];
  onSelectSpecial: (special: StoreSpecial) => void;
  onNavigateToSpecials: () => void;
}

export const LiveCameraNetwork: React.FC<LiveCameraNetworkProps> = ({
  cameras,
  specials,
  onSelectSpecial,
  onNavigateToSpecials
}) => {
  const [activeCamId, setActiveCamId] = useState<string>('cam3'); // Default to Cam 3 (River Mouth)
  const [isTimeLapse, setIsTimeLapse] = useState<boolean>(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [showPTZControls, setShowPTZControls] = useState<boolean>(false);
  const [currentTimeStr, setCurrentTimeStr] = useState<string>('');
  const [snapshotSuccess, setSnapshotSuccess] = useState<boolean>(false);
  const streamContainerRef = useRef<HTMLDivElement>(null);

  const activeCam = cameras.find((c) => c.id === activeCamId) || cameras[0];

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTimeStr(
        now.toLocaleDateString('en-AU', {
          weekday: 'short',
          day: 'numeric',
          month: 'short'
        }) +
          ' ' +
          now.toLocaleTimeString('en-AU', { hour12: true })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleToggleAudio = () => {
    const state = toggleAmbientAudio((playing) => setIsAudioPlaying(playing));
    setIsAudioPlaying(state);
  };

  const handleSnapshot = () => {
    // Create canvas snapshot
    const canvas = document.createElement('canvas');
    canvas.width = 1280;
    canvas.height = 720;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = activeCam.imageSrc;
      img.onload = () => {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        // Watermark
        ctx.fillStyle = 'rgba(2, 6, 23, 0.75)';
        ctx.fillRect(20, canvas.height - 70, 480, 50);
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText(`PORT STORE LIVE - ${activeCam.name.toUpperCase()}`, 35, canvas.height - 42);
        ctx.fillStyle = '#94a3b8';
        ctx.font = '14px sans-serif';
        ctx.fillText(`${currentTimeStr} | Swell: ${activeCam.barSwell}`, 35, canvas.height - 24);

        const a = document.createElement('a');
        a.download = `port-store-${activeCam.id}-${Date.now()}.jpg`;
        a.href = canvas.toDataURL('image/jpeg');
        a.click();
        setSnapshotSuccess(true);
        setTimeout(() => setSnapshotSuccess(false), 3000);
      };
    }
  };

  const handleFullscreen = () => {
    if (streamContainerRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        streamContainerRef.current.requestFullscreen();
      }
    }
  };

  const handlePan = (dx: number, dy: number) => {
    setPanOffset((prev) => ({
      x: Math.max(-50, Math.min(50, prev.x + dx)),
      y: Math.max(-50, Math.min(50, prev.y + dy))
    }));
  };

  const handleResetPTZ = () => {
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
  };

  return (
    <div className="space-y-6">
      {/* Bar Safety Header Notice */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/80 border border-cyan-800/40 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div
            className={`p-2.5 rounded-xl ${
              activeCam.barCondition.includes('Safe')
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                : activeCam.barCondition.includes('Moderate')
                ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
            }`}
          >
            {activeCam.barCondition.includes('Safe') ? (
              <CheckCircle className="w-6 h-6" />
            ) : (
              <AlertTriangle className="w-6 h-6 animate-bounce" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-extrabold tracking-wider text-cyan-400">
                Ocean Bar Crossing Condition
              </span>
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                  activeCam.barCondition.includes('Safe')
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                    : 'bg-amber-950 text-amber-300 border border-amber-800'
                }`}
              >
                {activeCam.barCondition}
              </span>
            </div>
            <p className="text-sm text-slate-200 mt-0.5 font-medium">
              Swell: <strong className="text-white">{activeCam.barSwell}</strong> • Tide:{' '}
              <strong className="text-white">{activeCam.currentTide}</strong> • Temp:{' '}
              <strong className="text-white">{activeCam.waterTemp}</strong>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-400">Check cams before boating</span>
          <button
            onClick={() => setActiveCamId('cam3')}
            className="px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 font-semibold transition flex items-center gap-1.5"
          >
            <Eye className="w-3.5 h-3.5" /> View Cam 3 Bar Stream
          </button>
        </div>
      </div>

      {/* Primary Video Container Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Stream Player Column (3 cols) */}
        <div className="lg:col-span-3 space-y-4">
          <div
            ref={streamContainerRef}
            className="relative aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-cyan-900/50 shadow-2xl group select-none"
          >
            {/* Live Camera Feed Canvas/Image with PTZ transform */}
            <div
              className="w-full h-full transition-transform duration-200 ease-out relative"
              style={{
                transform: `scale(${zoomLevel}) translate(${panOffset.x}px, ${panOffset.y}px)`
              }}
            >
              <img
                src={activeCam.imageSrc}
                alt={activeCam.name}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover ${
                  isTimeLapse ? 'brightness-110 saturate-125' : ''
                }`}
              />

              {/* Animated Ripple / Wave Overlay simulation */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/40 pointer-events-none" />
            </div>

            {/* Top Bar Overlay */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-auto">
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md text-emerald-400 border border-emerald-500/30 font-bold text-xs">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
                  {isTimeLapse ? 'TIMELAPSE MODE' : 'LIVE HD'}
                </span>
                <span className="px-3 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md text-slate-200 border border-slate-800 text-xs font-mono">
                  {activeCam.resolution} • {activeCam.fps}FPS
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md text-cyan-300 border border-cyan-800/60 text-xs font-mono font-medium">
                  {currentTimeStr}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md text-slate-300 text-xs font-semibold flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5 text-cyan-400" />
                  {activeCam.viewers}
                </span>
              </div>
            </div>

            {/* Bottom Stream Info Overlay */}
            <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3 pointer-events-auto">
              <div className="bg-slate-950/85 backdrop-blur-md p-3.5 rounded-xl border border-cyan-900/40 max-w-lg">
                <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider">
                  <Camera className="w-3.5 h-3.5" />
                  {activeCam.name}
                </div>
                <p className="text-xs text-slate-300 mt-1 line-clamp-2">{activeCam.description}</p>
                <div className="flex items-center gap-3 mt-2 text-[11px] text-slate-400">
                  <span>📍 {activeCam.location}</span>
                  <span>•</span>
                  <span>🌊 {activeCam.currentTide}</span>
                </div>
              </div>

              {/* Live Stream Interactive Controls Toolbar */}
              <div className="flex items-center gap-2 bg-slate-950/90 backdrop-blur-md p-2 rounded-xl border border-cyan-900/50">
                <button
                  onClick={() => setIsTimeLapse(!isTimeLapse)}
                  title="Toggle Time-Lapse Mode"
                  className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1 transition ${
                    isTimeLapse
                      ? 'bg-amber-400 text-slate-950 font-bold'
                      : 'bg-slate-900 hover:bg-slate-800 text-slate-200'
                  }`}
                >
                  {isTimeLapse ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span className="hidden sm:inline">TimeLapse</span>
                </button>

                <button
                  onClick={handleToggleAudio}
                  title="Toggle Ambient Coastal Audio (Waves & Currents)"
                  className={`p-2 rounded-lg transition ${
                    isAudioPlaying
                      ? 'bg-cyan-500 text-slate-950 font-bold'
                      : 'bg-slate-900 hover:bg-slate-800 text-slate-300'
                  }`}
                >
                  {isAudioPlaying ? <Volume2 className="w-4 h-4 animate-pulse" /> : <VolumeX className="w-4 h-4" />}
                </button>

                <button
                  onClick={() => setShowPTZControls(!showPTZControls)}
                  title="PTZ Pan/Tilt/Zoom Controls"
                  className={`p-2 rounded-lg transition ${
                    showPTZControls
                      ? 'bg-cyan-500 text-slate-950 font-bold'
                      : 'bg-slate-900 hover:bg-slate-800 text-slate-300'
                  }`}
                >
                  <Sliders className="w-4 h-4" />
                </button>

                <button
                  onClick={handleSnapshot}
                  title="Capture Stream Snapshot"
                  className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 transition"
                >
                  <Download className="w-4 h-4" />
                </button>

                <button
                  onClick={handleFullscreen}
                  title="Toggle Fullscreen"
                  className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 transition"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Floating PTZ Controls Box */}
            {showPTZControls && (
              <div className="absolute top-16 right-4 p-3 bg-slate-950/95 backdrop-blur-md rounded-xl border border-cyan-800/60 shadow-2xl z-20 space-y-3 w-48 pointer-events-auto">
                <div className="flex items-center justify-between text-xs font-bold text-cyan-300">
                  <span>PTZ Camera Rig</span>
                  <button onClick={handleResetPTZ} className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1">
                    <RefreshCw className="w-3 h-3" /> Reset
                  </button>
                </div>

                {/* Direction Pad */}
                <div className="grid grid-cols-3 gap-1 w-28 mx-auto">
                  <div />
                  <button
                    onClick={() => handlePan(0, -10)}
                    className="p-1.5 rounded bg-slate-900 hover:bg-cyan-600 text-slate-200 flex justify-center"
                  >
                    <ChevronUp className="w-4 h-4" />
                  </button>
                  <div />
                  <button
                    onClick={() => handlePan(-10, 0)}
                    className="p-1.5 rounded bg-slate-900 hover:bg-cyan-600 text-slate-200 flex justify-center"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <div className="p-1.5 text-center text-[10px] text-slate-400 font-mono">PTZ</div>

                  <button
                    onClick={() => handlePan(10, 0)}
                    className="p-1.5 rounded bg-slate-900 hover:bg-cyan-600 text-slate-200 flex justify-center"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <div />
                  <button
                    onClick={() => handlePan(0, 10)}
                    className="p-1.5 rounded bg-slate-900 hover:bg-cyan-600 text-slate-200 flex justify-center"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <div />
                </div>

                {/* Zoom Buttons */}
                <div className="flex items-center justify-between gap-2 text-xs">
                  <button
                    onClick={() => setZoomLevel((z) => Math.min(2.5, z + 0.2))}
                    className="flex-1 py-1 rounded bg-slate-900 hover:bg-cyan-600 text-slate-200 text-center font-bold"
                  >
                    + Zoom
                  </button>
                  <span className="text-[11px] font-mono text-cyan-400">{zoomLevel.toFixed(1)}x</span>
                  <button
                    onClick={() => setZoomLevel((z) => Math.max(1, z - 0.2))}
                    className="flex-1 py-1 rounded bg-slate-900 hover:bg-cyan-600 text-slate-200 text-center font-bold"
                  >
                    - Zoom
                  </button>
                </div>
              </div>
            )}

            {/* Snapshot Toast notification */}
            {snapshotSuccess && (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm shadow-2xl flex items-center gap-2 animate-fade-in z-30">
                <CheckCircle className="w-5 h-5" /> Snapshot Saved to Device!
              </div>
            )}
          </div>

          {/* Camera Stream Selector Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {cameras.map((cam) => {
              const isActive = cam.id === activeCamId;
              return (
                <button
                  key={cam.id}
                  onClick={() => setActiveCamId(cam.id)}
                  className={`p-3 rounded-xl border text-left transition relative overflow-hidden flex flex-col justify-between ${
                    isActive
                      ? 'bg-slate-900 border-cyan-400 ring-2 ring-cyan-500/20 shadow-lg'
                      : 'bg-slate-950/60 hover:bg-slate-900/80 border-slate-800 text-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                      {cam.name.split(':')[0]}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        cam.barCondition.includes('Safe')
                          ? 'bg-emerald-500/10 text-emerald-400'
                          : 'bg-amber-500/10 text-amber-400'
                      }`}
                    >
                      {cam.resolution}
                    </span>
                  </div>

                  <div className="aspect-video w-full rounded-lg overflow-hidden my-1 relative">
                    <img src={cam.imageSrc} alt={cam.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-slate-950/20" />
                    {isActive && (
                      <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-emerald-500 text-slate-950 font-extrabold text-[10px]">
                        ACTIVE
                      </div>
                    )}
                  </div>

                  <div className="mt-2">
                    <h4 className="text-xs font-bold text-slate-200 line-clamp-1">{cam.name}</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">Swell: {cam.barSwell}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sidebar Info & Featured Store Deals (1 col) */}
        <div className="space-y-6">
          {/* Live Coastal Environmental Telemetry Card */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-cyan-900/40 space-y-4">
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-cyan-400 flex items-center gap-2">
              <Compass className="w-4 h-4" /> Port Telemetry & Tide Gauge
            </h3>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <Thermometer className="w-3.5 h-3.5 text-cyan-400" /> Water Temp
                </div>
                <div className="text-base font-extrabold text-slate-100 mt-1">{activeCam.waterTemp}</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <Wind className="w-3.5 h-3.5 text-cyan-400" /> Wind Velocity
                </div>
                <div className="text-base font-extrabold text-slate-100 mt-1">{activeCam.wind}</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" /> Current Tide
                </div>
                <div className="text-xs font-extrabold text-emerald-400 mt-1">{activeCam.currentTide}</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Bar Swell
                </div>
                <div className="text-xs font-bold text-amber-300 mt-1">{activeCam.barSwell}</div>
              </div>
            </div>

            {/* Quick Recommendation */}
            <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-800/40 text-xs text-cyan-200">
              💡 <strong>Boating Advice:</strong> Best bar crossing window today is between <strong>12:30 PM and 3:30 PM</strong> during slack high tide.
            </div>
          </div>

          {/* Port Store Specials Banner Widget */}
          <div className="p-4 rounded-2xl bg-gradient-to-b from-slate-900 to-cyan-950 border border-cyan-800/60 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5" /> Featured Daily Special
              </span>
              <button
                onClick={onNavigateToSpecials}
                className="text-[11px] text-cyan-300 hover:underline font-semibold flex items-center gap-1"
              >
                All Deals →
              </button>
            </div>

            {specials.length > 0 && (
              <div
                onClick={() => onSelectSpecial(specials[0])}
                className="p-3 rounded-xl bg-slate-950/80 border border-cyan-900/50 hover:border-cyan-400 transition cursor-pointer group space-y-2"
              >
                <div className="aspect-video rounded-lg overflow-hidden relative">
                  <img src={specials[0].imageUrl} alt={specials[0].title} referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-amber-400 text-slate-950 font-black text-[10px]">
                    {specials[0].tag}
                  </span>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-100 group-hover:text-cyan-300 transition line-clamp-1">
                    {specials[0].title}
                  </h4>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-sm font-extrabold text-emerald-400">{specials[0].specialPrice}</span>
                    <span className="text-xs text-slate-400 line-through">{specials[0].originalPrice}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">{specials[0].description}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Real-time Coastal Tide Prediction Graph (Recharts) */}
      <TideChart />
    </div>
  );
};
