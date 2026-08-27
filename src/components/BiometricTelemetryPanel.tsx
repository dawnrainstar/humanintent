import React from 'react';
import { Heart, Activity, Brain, Eye, Sun, Volume2, ShieldCheck, Compass } from 'lucide-react';
import { BiometricTelemetry, EnvironmentalContext } from '../types';

interface BiometricTelemetryPanelProps {
  biometrics: BiometricTelemetry;
  context: EnvironmentalContext;
  onUpdateBiometrics: (partial: Partial<BiometricTelemetry>) => void;
  onUpdateContext: (partial: Partial<EnvironmentalContext>) => void;
}

export const BiometricTelemetryPanel: React.FC<BiometricTelemetryPanelProps> = ({
  biometrics,
  context,
  onUpdateBiometrics,
  onUpdateContext,
}) => {
  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 backdrop-blur-xl shadow-xl space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
            <Heart className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white tracking-tight">Biometric Telemetry Matrix</h3>
            <p className="text-xs text-slate-400">Continuous non-invasive physiological vectors</p>
          </div>
        </div>
        <div className="flex items-center space-x-1.5 text-[11px] font-mono bg-slate-800/80 px-2.5 py-1 rounded-full text-emerald-400 border border-slate-700">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Local Edge Encrypted</span>
        </div>
      </div>

      {/* Primary Biometric Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {/* Heart Rate */}
        <div className="bg-slate-950/60 p-3 rounded-2xl border border-slate-800/80">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="flex items-center space-x-1">
              <Heart className="w-3.5 h-3.5 text-rose-400" />
              <span>Heart Rate</span>
            </span>
            <span className="font-mono text-white font-semibold">{biometrics.heartRate} BPM</span>
          </div>
          <input
            type="range"
            min="50"
            max="140"
            value={biometrics.heartRate}
            onChange={(e) => onUpdateBiometrics({ heartRate: Number(e.target.value) })}
            className="w-full accent-rose-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
            <span>Rest (55)</span>
            <span>Spike (130)</span>
          </div>
        </div>

        {/* HRV */}
        <div className="bg-slate-950/60 p-3 rounded-2xl border border-slate-800/80">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="flex items-center space-x-1">
              <Activity className="w-3.5 h-3.5 text-sky-400" />
              <span>HRV Rhythm</span>
            </span>
            <span className="font-mono text-white font-semibold">{biometrics.hrv} ms</span>
          </div>
          <input
            type="range"
            min="20"
            max="110"
            value={biometrics.hrv}
            onChange={(e) => onUpdateBiometrics({ hrv: Number(e.target.value) })}
            className="w-full accent-sky-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
            <span>Fatigued</span>
            <span>Adaptive</span>
          </div>
        </div>

        {/* Cognitive Load */}
        <div className="bg-slate-950/60 p-3 rounded-2xl border border-slate-800/80">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="flex items-center space-x-1">
              <Brain className="w-3.5 h-3.5 text-purple-400" />
              <span>Cognitive Strain</span>
            </span>
            <span className="font-mono text-white font-semibold">{biometrics.cognitiveLoad}/100</span>
          </div>
          <input
            type="range"
            min="10"
            max="100"
            value={biometrics.cognitiveLoad}
            onChange={(e) => onUpdateBiometrics({ cognitiveLoad: Number(e.target.value) })}
            className="w-full accent-purple-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
            <span>Zen (15)</span>
            <span>Overload (95)</span>
          </div>
        </div>

        {/* Galvanic Skin Response (GSR) */}
        <div className="bg-slate-950/60 p-3 rounded-2xl border border-slate-800/80">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="flex items-center space-x-1">
              <Activity className="w-3.5 h-3.5 text-amber-400" />
              <span>Skin Arousal</span>
            </span>
            <span className="font-mono text-white font-semibold">{(biometrics.gsr * 100).toFixed(0)}%</span>
          </div>
          <input
            type="range"
            min="0.1"
            max="1.0"
            step="0.05"
            value={biometrics.gsr}
            onChange={(e) => onUpdateBiometrics({ gsr: Number(e.target.value) })}
            className="w-full accent-amber-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
            <span>Calm (0.2)</span>
            <span>Excited (0.9)</span>
          </div>
        </div>

        {/* Ambient Lux */}
        <div className="bg-slate-950/60 p-3 rounded-2xl border border-slate-800/80">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="flex items-center space-x-1">
              <Sun className="w-3.5 h-3.5 text-yellow-400" />
              <span>Ambient Lux</span>
            </span>
            <span className="font-mono text-white font-semibold">{context.ambientLux} lx</span>
          </div>
          <input
            type="range"
            min="5"
            max="2500"
            step="25"
            value={context.ambientLux}
            onChange={(e) => onUpdateContext({ ambientLux: Number(e.target.value) })}
            className="w-full accent-yellow-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
            <span>Midnight (10)</span>
            <span>Sunlight (2000)</span>
          </div>
        </div>

        {/* Ambient Noise */}
        <div className="bg-slate-950/60 p-3 rounded-2xl border border-slate-800/80">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="flex items-center space-x-1">
              <Volume2 className="w-3.5 h-3.5 text-indigo-400" />
              <span>Acoustic Noise</span>
            </span>
            <span className="font-mono text-white font-semibold">{context.ambientNoiseDb} dB</span>
          </div>
          <input
            type="range"
            min="20"
            max="95"
            value={context.ambientNoiseDb}
            onChange={(e) => onUpdateContext({ ambientNoiseDb: Number(e.target.value) })}
            className="w-full accent-indigo-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
            <span>Quiet (25)</span>
            <span>Transit (85)</span>
          </div>
        </div>
      </div>

      {/* Contextual State Metadata Chips */}
      <div className="flex flex-wrap gap-2 pt-1">
        <div className="bg-slate-950/80 border border-slate-800 px-3 py-1.5 rounded-xl text-xs flex items-center space-x-2 text-slate-300">
          <Eye className="w-3.5 h-3.5 text-sky-400" />
          <span>Gaze Stability:</span>
          <span className="font-mono text-white font-semibold">{biometrics.pupilGazeStability}%</span>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 px-3 py-1.5 rounded-xl text-xs flex items-center space-x-2 text-slate-300">
          <Compass className="w-3.5 h-3.5 text-emerald-400" />
          <span>Motion Kinetic:</span>
          <span className="font-mono text-emerald-300 font-semibold">{context.motionState}</span>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 px-3 py-1.5 rounded-xl text-xs flex items-center space-x-2 text-slate-300">
          <Activity className="w-3.5 h-3.5 text-purple-400" />
          <span>Circadian Phase:</span>
          <span className="font-mono text-purple-300 font-semibold">{biometrics.circadianPhase}</span>
        </div>
      </div>
    </div>
  );
};
