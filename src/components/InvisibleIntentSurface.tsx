import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Zap,
  Send,
  Mic,
  Moon,
  Shield,
  FileText,
  Radio,
  Sun,
  Activity,
  CheckCircle2,
  Headphones,
  Compass,
  Clock,
  Fingerprint,
  ChevronRight,
  ShieldCheck,
  Video,
  Loader2,
  RefreshCw,
  Cpu,
} from 'lucide-react';
import { IntentPrediction, SuggestedAction, ExecutionResult, BiometricTelemetry, EnvironmentalContext, MicroGesture } from '../types';
import { soundEngine } from '../utils/audio';
import confetti from 'canvas-confetti';

interface InvisibleIntentSurfaceProps {
  intent: IntentPrediction | null;
  biometrics: BiometricTelemetry;
  context: EnvironmentalContext;
  gesture: MicroGesture;
  isLoadingIntent: boolean;
  onRefreshIntent: () => void;
  onSimulateGesture: (type: MicroGesture['type']) => void;
}

export const InvisibleIntentSurface: React.FC<InvisibleIntentSurfaceProps> = ({
  intent,
  biometrics,
  context,
  gesture,
  isLoadingIntent,
  onRefreshIntent,
  onSimulateGesture,
}) => {
  const [executingActionId, setExecutingActionId] = useState<string | null>(null);
  const [executionResult, setExecutionResult] = useState<ExecutionResult | null>(null);
  const [isVoiceListening, setIsVoiceListening] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState('');

  // Icon mapping
  const getActionIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap': return <Zap className="w-4 h-4" />;
      case 'Send': return <Send className="w-4 h-4" />;
      case 'Mic': return <Mic className="w-4 h-4" />;
      case 'Moon': return <Moon className="w-4 h-4" />;
      case 'Shield': return <Shield className="w-4 h-4" />;
      case 'FileText': return <FileText className="w-4 h-4" />;
      case 'Radio': return <Radio className="w-4 h-4" />;
      case 'Sun': return <Sun className="w-4 h-4" />;
      case 'Activity': return <Activity className="w-4 h-4" />;
      case 'Headphones': return <Headphones className="w-4 h-4" />;
      case 'Video': return <Video className="w-4 h-4" />;
      case 'ShieldCheck': return <ShieldCheck className="w-4 h-4" />;
      default: return <Sparkles className="w-4 h-4" />;
    }
  };

  const handleExecuteAction = async (action: SuggestedAction) => {
    soundEngine.playMicroTick(920);
    setExecutingActionId(action.id);
    setExecutionResult(null);

    try {
      const response = await fetch('/api/execute-invisible-action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          actionId: action.id,
          actionLabel: action.label,
          intentTitle: intent?.title || 'Contextual Intent',
          context,
        }),
      });

      const data = await response.json();
      if (data.success && data.executionResult) {
        soundEngine.playActionComplete();
        setExecutionResult(data.executionResult);
        
        // Trigger subtle haptic visual particle burst
        confetti({
          particleCount: 28,
          spread: 45,
          origin: { y: 0.65, x: 0.5 },
          colors: ['#38bdf8', '#818cf8', '#34d399', '#f43f5e'],
          ticks: 120,
          gravity: 1.2,
          scalar: 0.7,
        });
      }
    } catch {
      // Offline fallback execution
      soundEngine.playActionComplete();
      setExecutionResult({
        status: 'completed',
        headline: `Executed: ${action.label}`,
        details: `Zero-touch intent processed instantly on local neural TPU.`,
        timestamp: new Date().toLocaleTimeString(),
        hapticProfile: 'crisp_double_pulse',
      });
    } finally {
      setExecutingActionId(null);
    }
  };

  const handleTriggerVoice = () => {
    soundEngine.playMicroTick(1100);
    setIsVoiceListening(true);
    setVoiceTranscript('Listening to vocal inflection & cognitive cadence...');
    setTimeout(() => {
      setVoiceTranscript('"Reschedule 3:30 sync to tomorrow morning and send executive summary"');
      setTimeout(() => {
        setIsVoiceListening(false);
        onRefreshIntent();
      }, 1400);
    }, 1800);
  };

  return (
    <div id="invisible-intent-surface" className="relative z-10 w-full h-full flex flex-col justify-between p-5 text-slate-100 select-none">
      {/* Top Status & Edge Neural Inference Bar */}
      <div className="flex items-center justify-between pt-2">
        <div className="flex items-center space-x-2 bg-slate-900/70 backdrop-blur-md px-2.5 py-1 rounded-full border border-slate-700/50 shadow-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[10px] font-mono tracking-wide text-slate-300">
            ZERO-MENU OS • 4.2ms
          </span>
        </div>

        <div className="flex items-center space-x-1.5">
          <button
            onClick={onRefreshIntent}
            disabled={isLoadingIntent}
            title="Recalculate Intent Inference"
            className="p-1.5 rounded-full bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 hover:text-white border border-slate-700/40 transition active:scale-95 disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoadingIntent ? 'animate-spin text-sky-400' : ''}`} />
          </button>
          <div className="bg-slate-900/70 backdrop-blur-md px-2.5 py-1 rounded-full border border-slate-700/50 flex items-center space-x-1">
            <Fingerprint className="w-3 h-3 text-sky-400" />
            <span className="text-[10px] font-mono text-sky-300">
              {Math.round((intent?.confidence || 0.92) * 100)}% Match
            </span>
          </div>
        </div>
      </div>

      {/* Middle Core Area: Intent Halo & Dynamic Anticipation Display */}
      <div className="my-auto flex flex-col items-center justify-center text-center px-1">
        {/* Active Listening Overlay */}
        <AnimatePresence>
          {isVoiceListening && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="mb-4 bg-sky-950/80 border border-sky-500/40 rounded-2xl p-3.5 backdrop-blur-xl w-full text-left"
            >
              <div className="flex items-center space-x-2 text-xs font-mono text-sky-400 mb-1">
                <Mic className="w-3.5 h-3.5 animate-pulse text-sky-300" />
                <span>VOICE RESONANCE SYNTHESIS</span>
              </div>
              <p className="text-xs text-sky-100 italic">{voiceTranscript}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dynamic Intent Card Manifestation */}
        <AnimatePresence mode="wait">
          {isLoadingIntent ? (
            <motion.div
              key="loading-state"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col items-center py-6"
            >
              <div className="relative mb-3">
                <div className="w-12 h-12 rounded-full border-2 border-sky-400/30 border-t-sky-400 animate-spin flex items-center justify-center"></div>
                <Cpu className="w-5 h-5 text-sky-400 absolute inset-0 m-auto" />
              </div>
              <span className="text-xs font-mono uppercase tracking-widest text-sky-300/80">
                Fusing Multimodal Telemetry...
              </span>
              <span className="text-[11px] text-slate-400 mt-1">
                Neural Transformer synthesizing micro-gestures & pulse
              </span>
            </motion.div>
          ) : intent ? (
            <motion.div
              key={intent.title}
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -12 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="w-full text-left"
            >
              {/* Category & Cognitive State Badge */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-800/80 border border-slate-700/60 text-slate-300">
                  {intent.category}
                </span>
                <span className="text-[10px] text-slate-400 font-mono">
                  {intent.cognitiveState.split('(')[0].trim()}
                </span>
              </div>

              {/* Title & Predictive Summary */}
              <h2 className="text-lg font-semibold tracking-tight text-white leading-snug mb-1">
                {intent.title}
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed mb-3 bg-slate-900/40 p-2.5 rounded-xl border border-slate-800/60 backdrop-blur-md">
                {intent.summary}
              </p>

              {/* Algorithmic Rationale Footprint */}
              <div className="mb-3.5 flex items-start space-x-1.5 text-[10px] text-slate-400 bg-slate-950/60 p-2 rounded-lg border border-slate-800/40">
                <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span className="leading-tight line-clamp-2">{intent.rationale}</span>
              </div>

              {/* Suggested Zero-Touch Actions */}
              <div className="space-y-1.5">
                <div className="text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1">
                  Anticipated Micro-Actions
                </div>
                {intent.suggestedActions.map((action) => (
                  <motion.button
                    key={action.id}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleExecuteAction(action)}
                    disabled={executingActionId === action.id}
                    className={`w-full text-left p-2.5 rounded-xl border transition flex items-center justify-between group ${
                      executingActionId === action.id
                        ? 'bg-sky-950/80 border-sky-500 text-white'
                        : 'bg-slate-900/80 hover:bg-slate-800/90 border-slate-700/60 text-slate-200 shadow-sm'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5 min-w-0">
                      <div className="w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center text-sky-400 group-hover:text-sky-300 border border-slate-700/50 shrink-0">
                        {executingActionId === action.id ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          getActionIcon(action.icon)
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-slate-100 group-hover:text-white truncate">
                          {action.label}
                        </div>
                        {action.payloadPreview && (
                          <div className="text-[10px] text-slate-400 truncate">
                            {action.payloadPreview}
                          </div>
                        )}
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-slate-300 shrink-0 transition group-hover:translate-x-0.5" />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : (
            <div className="text-center py-6 text-slate-400 text-xs">
              Perform a micro-gesture or tap any scenario to trigger algorithmic prediction.
            </div>
          )}
        </AnimatePresence>

        {/* Execution Result Modal / Toast Banner */}
        <AnimatePresence>
          {executionResult && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 15 }}
              className="mt-3 w-full bg-emerald-950/90 border border-emerald-500/50 rounded-2xl p-3 text-left backdrop-blur-xl shadow-lg"
            >
              <div className="flex items-center justify-between text-emerald-300 text-xs font-semibold mb-1">
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{executionResult.headline}</span>
                </div>
                <button
                  onClick={() => setExecutionResult(null)}
                  className="text-[10px] text-emerald-400 hover:text-emerald-200"
                >
                  ✕
                </button>
              </div>
              <p className="text-[11px] text-emerald-100 leading-relaxed">
                {executionResult.details}
              </p>
              {executionResult.generatedContent && (
                <div className="mt-2 p-2 bg-emerald-900/40 rounded-lg text-[10px] font-mono text-emerald-200 border border-emerald-700/40">
                  {executionResult.generatedContent}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Invisible Gesture Bar & Quick Micro-Interactions */}
      <div className="pt-2">
        <div className="bg-slate-900/80 backdrop-blur-md rounded-2xl p-2.5 border border-slate-700/50 shadow-md">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-2 px-1">
            <span>DIRECT MICRO-GESTURES</span>
            <span className="text-sky-400">TOUCH • TILT • DWELL</span>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            <button
              onClick={() => {
                soundEngine.playMicroTick(740);
                onSimulateGesture('touch_dwell');
              }}
              className={`p-2 rounded-xl text-[10px] font-medium transition flex flex-col items-center justify-center ${
                gesture.type === 'touch_dwell'
                  ? 'bg-sky-600 text-white font-semibold shadow'
                  : 'bg-slate-800/80 hover:bg-slate-700/80 text-slate-300'
              }`}
            >
              <Clock className="w-3.5 h-3.5 mb-1 text-sky-300" />
              <span>Dwell</span>
            </button>

            <button
              onClick={() => {
                soundEngine.playMicroTick(860);
                onSimulateGesture('micro_flick');
              }}
              className={`p-2 rounded-xl text-[10px] font-medium transition flex flex-col items-center justify-center ${
                gesture.type === 'micro_flick'
                  ? 'bg-sky-600 text-white font-semibold shadow'
                  : 'bg-slate-800/80 hover:bg-slate-700/80 text-slate-300'
              }`}
            >
              <Zap className="w-3.5 h-3.5 mb-1 text-amber-300" />
              <span>Flick</span>
            </button>

            <button
              onClick={() => {
                soundEngine.playMicroTick(620);
                onSimulateGesture('tension_hold');
              }}
              className={`p-2 rounded-xl text-[10px] font-medium transition flex flex-col items-center justify-center ${
                gesture.type === 'tension_hold'
                  ? 'bg-sky-600 text-white font-semibold shadow'
                  : 'bg-slate-800/80 hover:bg-slate-700/80 text-slate-300'
              }`}
            >
              <Fingerprint className="w-3.5 h-3.5 mb-1 text-rose-300" />
              <span>Tension</span>
            </button>

            <button
              onClick={handleTriggerVoice}
              className={`p-2 rounded-xl text-[10px] font-medium transition flex flex-col items-center justify-center ${
                isVoiceListening
                  ? 'bg-emerald-600 text-white animate-pulse'
                  : 'bg-slate-800/80 hover:bg-slate-700/80 text-slate-300'
              }`}
            >
              <Mic className="w-3.5 h-3.5 mb-1 text-emerald-300" />
              <span>Voice</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
