import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { PhoneChassis } from './components/PhoneChassis';
import { BiometricTelemetryPanel } from './components/BiometricTelemetryPanel';
import { GestureControls } from './components/GestureControls';
import { ScenarioSelector } from './components/ScenarioSelector';
import { NeuralArchitectureModal } from './components/NeuralArchitectureModal';
import { CameraBiometricModal } from './components/CameraBiometricModal';
import { PRESET_SCENARIOS } from './data/scenarios';
import { BiometricTelemetry, EnvironmentalContext, IntentPrediction, MicroGesture, PresetScenario } from './types';
import { soundEngine } from './utils/audio';
import { Sparkles, Activity, ShieldCheck, Zap, Info, Layers, Eye } from 'lucide-react';

export default function App() {
  const [activeScenario, setActiveScenario] = useState<PresetScenario>(PRESET_SCENARIOS[0]);
  const [biometrics, setBiometrics] = useState<BiometricTelemetry>(PRESET_SCENARIOS[0].biometrics);
  const [context, setContext] = useState<EnvironmentalContext>(PRESET_SCENARIOS[0].context);
  const [gesture, setGesture] = useState<MicroGesture>(PRESET_SCENARIOS[0].gesture);
  const [intent, setIntent] = useState<IntentPrediction | null>(PRESET_SCENARIOS[0].previewIntent);
  const [isLoadingIntent, setIsLoadingIntent] = useState<boolean>(false);

  // Modals
  const [isArchitectureOpen, setIsArchitectureOpen] = useState(false);
  const [isCameraScannerOpen, setIsCameraScannerOpen] = useState(false);

  // Synthesize intent via Gemini 3.7 Flash API
  const fetchIntentPrediction = useCallback(async () => {
    setIsLoadingIntent(true);
    soundEngine.playMicroTick(700);

    try {
      const res = await fetch('/api/predict-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          gesture,
          biometrics,
          context,
          activeScenario: activeScenario.name,
        }),
      });

      const data = await res.json();
      if (data.success && data.intent) {
        setIntent(data.intent);
        soundEngine.playIntentManifest();
      } else {
        // Fallback to scenario's natural intent
        setIntent(activeScenario.previewIntent);
      }
    } catch {
      setIntent(activeScenario.previewIntent);
    } finally {
      setIsLoadingIntent(false);
    }
  }, [gesture, biometrics, context, activeScenario]);

  // When scenario changes, update all states and intent
  const handleSelectScenario = (scenario: PresetScenario) => {
    soundEngine.playMicroTick(800);
    setActiveScenario(scenario);
    setBiometrics(scenario.biometrics);
    setContext(scenario.context);
    setGesture(scenario.gesture);
    setIntent(scenario.previewIntent);
  };

  // Direct touch/drag gesture on phone screen
  const handleDirectTouchGesture = (gestureData: Partial<MicroGesture>) => {
    setGesture((prev) => ({
      ...prev,
      ...gestureData,
    }));
  };

  // Quick preset gesture button
  const handleSimulateGesture = (type: MicroGesture['type']) => {
    const gesturePresets: Record<MicroGesture['type'], Partial<MicroGesture>> = {
      touch_dwell: { type: 'touch_dwell', dwellTimeMs: 850, velocity: 0.3, jitterScore: 0.18, pressure: 0.6 },
      micro_flick: { type: 'micro_flick', dwellTimeMs: 140, velocity: 3.2, jitterScore: 0.62, pressure: 0.8 },
      tension_hold: { type: 'tension_hold', dwellTimeMs: 900, velocity: 0.1, jitterScore: 0.72, pressure: 0.95 },
      radial_arc: { type: 'radial_arc', dwellTimeMs: 380, velocity: 1.8, jitterScore: 0.3, pressure: 0.55 },
      tremor_hesitation: { type: 'tremor_hesitation', dwellTimeMs: 1100, velocity: 0.4, jitterScore: 0.5, pressure: 0.4 },
      tilt_squeeze: { type: 'tilt_squeeze', dwellTimeMs: 600, velocity: 0.8, jitterScore: 0.35, pressure: 0.85 },
      double_tap_glide: { type: 'double_tap_glide', dwellTimeMs: 280, velocity: 2.1, jitterScore: 0.4, pressure: 0.7 },
    };

    setGesture((prev) => ({
      ...prev,
      ...gesturePresets[type],
    }));

    // Trigger intent synthesis
    setTimeout(() => {
      fetchIntentPrediction();
    }, 150);
  };

  const handleApplyCameraBiometrics = (pulse: number, gaze: number) => {
    setBiometrics((prev) => ({
      ...prev,
      heartRate: pulse,
      pupilGazeStability: gaze,
    }));
    setTimeout(() => {
      fetchIntentPrediction();
    }, 200);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-sky-500 selection:text-white flex flex-col">
      {/* Global Header */}
      <Header
        onOpenArchitecture={() => setIsArchitectureOpen(true)}
        onOpenOpticalScanner={() => setIsCameraScannerOpen(true)}
      />

      {/* Main Experience Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Concept Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-900/90 to-sky-950/40 border border-slate-800 rounded-3xl p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono text-sky-400 bg-sky-950/80 px-2.5 py-0.5 rounded-full border border-sky-800/60 uppercase font-semibold">
                Invisible UI Paradigm
              </span>
              <span className="text-xs text-slate-400 font-mono">Subconscious Human-Computer Alignment</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Predicting Human Intent Before You Touch a Menu
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Experience the transition from 40 years of static hierarchical menus (1984–2024) to a continuous sensory organism. Algorithmic Intuition fuses micro-gestures, heart rate, skin conductance, and ambient context into instant zero-touch action crystallization.
            </p>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={() => setIsArchitectureOpen(true)}
              className="px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-medium transition shadow-sm flex items-center space-x-2"
            >
              <Info className="w-3.5 h-3.5 text-sky-400" />
              <span>How It Works</span>
            </button>
          </div>
        </div>

        {/* Core Interactive Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left / Center Column: The Interactive Mobile Handset Simulation */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center bg-slate-900/60 border border-slate-800/80 rounded-3xl p-6 backdrop-blur-xl shadow-2xl">
            <div className="w-full flex items-center justify-between mb-4 px-2">
              <span className="text-xs font-mono font-medium text-slate-400 flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping"></span>
                <span>LIVE INVISIBLE OS CANVAS</span>
              </span>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-950/80 border border-emerald-800/50 px-2 py-0.5 rounded-full">
                Edge Neural TPU Active
              </span>
            </div>

            <PhoneChassis
              intent={intent}
              biometrics={biometrics}
              context={context}
              gesture={gesture}
              isLoadingIntent={isLoadingIntent}
              onRefreshIntent={fetchIntentPrediction}
              onSimulateGesture={handleSimulateGesture}
              onDirectTouchGesture={handleDirectTouchGesture}
            />
          </div>

          {/* Right Column: Telemetry Matrix, Gesture Laboratory & Scenario Suite */}
          <div className="lg:col-span-7 space-y-6">
            {/* Preset Scenario Selector */}
            <ScenarioSelector
              selectedScenarioId={activeScenario.id}
              onSelectScenario={handleSelectScenario}
              onTriggerDeepGeminiAnalysis={fetchIntentPrediction}
              isAnalyzing={isLoadingIntent}
            />

            {/* Micro-Gesture Kinematic Controls */}
            <GestureControls
              gesture={gesture}
              onUpdateGesture={(partial) => setGesture((prev) => ({ ...prev, ...partial }))}
              onTriggerPresetGesture={handleSimulateGesture}
            />

            {/* Biometric Telemetry Matrix */}
            <BiometricTelemetryPanel
              biometrics={biometrics}
              context={context}
              onUpdateBiometrics={(partial) => setBiometrics((prev) => ({ ...prev, ...partial }))}
              onUpdateContext={(partial) => setContext((prev) => ({ ...prev, ...partial }))}
            />
          </div>
        </div>
      </main>

      {/* Modals */}
      <NeuralArchitectureModal
        isOpen={isArchitectureOpen}
        onClose={() => setIsArchitectureOpen(false)}
      />

      <CameraBiometricModal
        isOpen={isCameraScannerOpen}
        onClose={() => setIsCameraScannerOpen(false)}
        onApplyBiometrics={handleApplyCameraBiometrics}
      />
    </div>
  );
}
