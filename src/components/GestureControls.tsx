import React from 'react';
import { Fingerprint, Move, Gauge, RotateCcw, Zap, Clock } from 'lucide-react';
import { MicroGesture } from '../types';

interface GestureControlsProps {
  gesture: MicroGesture;
  onUpdateGesture: (partial: Partial<MicroGesture>) => void;
  onTriggerPresetGesture: (type: MicroGesture['type']) => void;
}

export const GestureControls: React.FC<GestureControlsProps> = ({
  gesture,
  onUpdateGesture,
  onTriggerPresetGesture,
}) => {
  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 backdrop-blur-xl shadow-xl space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400">
            <Fingerprint className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white tracking-tight">Micro-Gesture Synthesis</h3>
            <p className="text-xs text-slate-400">Sub-threshold kinematic & pressure dynamics</p>
          </div>
        </div>
        <span className="text-[11px] font-mono bg-sky-950/80 text-sky-400 px-2.5 py-0.5 rounded-full border border-sky-800/60 uppercase">
          {gesture.type.replace('_', ' ')}
        </span>
      </div>

      {/* Preset Gestures Toolbar */}
      <div>
        <div className="text-xs font-medium text-slate-400 mb-2">Simulate Natural Micro-Gestures:</div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {[
            { type: 'touch_dwell', label: 'Dwell (Focus)', desc: '850ms hold' },
            { type: 'micro_flick', label: 'Micro-Flick', desc: 'Fast flick' },
            { type: 'tension_hold', label: 'Tension Clamp', desc: 'High pressure' },
            { type: 'radial_arc', label: 'Radial Sweep', desc: 'Thumb curve' },
            { type: 'tremor_hesitation', label: 'Hesitation', desc: 'Jittery drift' },
            { type: 'tilt_squeeze', label: 'Tilt-Squeeze', desc: 'Dual-side clamp' },
          ].map((item) => (
            <button
              key={item.type}
              onClick={() => onTriggerPresetGesture(item.type as MicroGesture['type'])}
              className={`p-2 rounded-xl text-left border transition ${
                gesture.type === item.type
                  ? 'bg-sky-600/30 border-sky-500 text-white shadow-sm'
                  : 'bg-slate-950/50 hover:bg-slate-800/60 border-slate-800 text-slate-300'
              }`}
            >
              <div className="text-xs font-medium truncate">{item.label}</div>
              <div className="text-[10px] text-slate-400 truncate">{item.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Sliders Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
        {/* Micro-Tremor Jitter */}
        <div className="bg-slate-950/60 p-3 rounded-2xl border border-slate-800/80">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="flex items-center space-x-1">
              <Gauge className="w-3 h-3 text-amber-400" />
              <span>Micro-Jitter</span>
            </span>
            <span className="font-mono text-white font-semibold">{gesture.jitterScore}</span>
          </div>
          <input
            type="range"
            min="0.05"
            max="0.95"
            step="0.05"
            value={gesture.jitterScore}
            onChange={(e) => onUpdateGesture({ jitterScore: Number(e.target.value) })}
            className="w-full accent-amber-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>

        {/* Swipe Velocity */}
        <div className="bg-slate-950/60 p-3 rounded-2xl border border-slate-800/80">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="flex items-center space-x-1">
              <Zap className="w-3 h-3 text-sky-400" />
              <span>Velocity</span>
            </span>
            <span className="font-mono text-white font-semibold">{gesture.velocity} px/ms</span>
          </div>
          <input
            type="range"
            min="0.1"
            max="4.0"
            step="0.1"
            value={gesture.velocity}
            onChange={(e) => onUpdateGesture({ velocity: Number(e.target.value) })}
            className="w-full accent-sky-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>

        {/* Dwell Duration */}
        <div className="bg-slate-950/60 p-3 rounded-2xl border border-slate-800/80">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="flex items-center space-x-1">
              <Clock className="w-3 h-3 text-emerald-400" />
              <span>Dwell Time</span>
            </span>
            <span className="font-mono text-white font-semibold">{gesture.dwellTimeMs} ms</span>
          </div>
          <input
            type="range"
            min="100"
            max="2000"
            step="50"
            value={gesture.dwellTimeMs}
            onChange={(e) => onUpdateGesture({ dwellTimeMs: Number(e.target.value) })}
            className="w-full accent-emerald-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>

        {/* Pressure Index */}
        <div className="bg-slate-950/60 p-3 rounded-2xl border border-slate-800/80">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="flex items-center space-x-1">
              <Fingerprint className="w-3 h-3 text-rose-400" />
              <span>Pressure</span>
            </span>
            <span className="font-mono text-white font-semibold">{(gesture.pressure * 100).toFixed(0)}%</span>
          </div>
          <input
            type="range"
            min="0.1"
            max="1.0"
            step="0.05"
            value={gesture.pressure}
            onChange={(e) => onUpdateGesture({ pressure: Number(e.target.value) })}
            className="w-full accent-rose-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};
