import React from 'react';
import { X, Cpu, ShieldCheck, Zap, Layers, Activity, Sparkles, CheckCircle2 } from 'lucide-react';

interface NeuralArchitectureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NeuralArchitectureModal: React.FC<NeuralArchitectureModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700/80 rounded-3xl max-w-3xl w-full p-6 text-slate-100 shadow-2xl overflow-y-auto max-h-[90vh] space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">Algorithmic Intuition Architecture</h2>
              <p className="text-xs text-slate-400">Dual-Tier Hybrid Edge TinyML + Gemini 3.7 Flash Intent Pipeline</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Dual-Tier Pipeline Diagram */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Tier 1: Edge NPU */}
          <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-emerald-400 bg-emerald-950/80 border border-emerald-800/60 px-2 py-0.5 rounded-full">
                TIER 1 • ON-DEVICE NPU
              </span>
              <span className="text-xs font-mono text-slate-400">4.2ms Latency</span>
            </div>
            <h4 className="text-sm font-semibold text-white">Edge Quantized Kinematic Transformer</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Processes 120Hz touch pressure curves, sub-pixel tremor jitter, gyro tilt vectors, and camera photoplethysmography heart rate without cloud network dependencies.
            </p>
            <div className="space-y-1.5 text-xs text-slate-400 font-mono pt-1">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Zero raw biometric data leaves the device</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Instant haptic resonance feedback (0-frame lag)</span>
              </div>
            </div>
          </div>

          {/* Tier 2: Gemini 3.7 Flash Cloud Synthesizer */}
          <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-sky-400 bg-sky-950/80 border border-sky-800/60 px-2 py-0.5 rounded-full">
                TIER 2 • GEMINI 3.7 FLASH
              </span>
              <span className="text-xs font-mono text-slate-400">Deep Contextualizer</span>
            </div>
            <h4 className="text-sm font-semibold text-white">Multimodal Intent Synthesizer</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Fuses contextual time, calendar proximity, NASA-TLX cognitive strain index, and acoustic ambience to generate rich anticipatory micro-actions and instant generative drafts.
            </p>
            <div className="space-y-1.5 text-xs text-slate-400 font-mono pt-1">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                <span>Contextual zero-touch action generation</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                <span>Adaptive cognitive decompression morphs</span>
              </div>
            </div>
          </div>
        </div>

        {/* Paradigm Comparison: Legacy Menus vs Invisible UI */}
        <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-4 space-y-3">
          <h4 className="text-sm font-semibold text-white flex items-center space-x-2">
            <Layers className="w-4 h-4 text-purple-400" />
            <span>The Invisible UI Paradigm Shift</span>
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-rose-950/20 border border-rose-900/40">
              <div className="font-semibold text-rose-400 mb-1">Legacy Menus (1984–2024)</div>
              <ul className="space-y-1 text-slate-400 list-disc list-inside">
                <li>Hierarchical folders, tabs, and hamburger drawers</li>
                <li>Requires 4-7 taps and active visual search</li>
                <li>Forces user to navigate cognitive tree</li>
                <li>Static layouts unaware of stress or mobility</li>
              </ul>
            </div>

            <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-900/40">
              <div className="font-semibold text-emerald-400 mb-1">Algorithmic Intuition (2025+)</div>
              <ul className="space-y-1 text-slate-300 list-disc list-inside">
                <li>Seamless invisible canvas with dynamic intent halo</li>
                <li>0 taps to surface; 1 gesture to complete</li>
                <li>Subconscious micro-gesture & biometric alignment</li>
                <li>Self-tuning luminance, noise shield, and triage</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs text-slate-400">
          <div className="flex items-center space-x-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>End-to-End Synthetic Latent Vector Security</span>
          </div>
          <button
            onClick={onClose}
            className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-1.5 rounded-xl font-medium transition"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};
