export type GestureType =
  | 'touch_dwell'
  | 'micro_flick'
  | 'tension_hold'
  | 'radial_arc'
  | 'tremor_hesitation'
  | 'tilt_squeeze'
  | 'double_tap_glide';

export interface MicroGesture {
  type: GestureType;
  dwellTimeMs: number;
  jitterScore: number; // 0 to 1
  velocity: number; // px/ms
  tiltPitch: number; // degrees
  tiltRoll: number; // degrees
  pressure: number; // 0 to 1
  startPos?: { x: number; y: number };
  currentPos?: { x: number; y: number };
}

export interface BiometricTelemetry {
  heartRate: number; // BPM
  hrv: number; // ms
  gsr: number; // Galvanic skin response / arousal index 0-1
  cognitiveLoad: number; // 0-100 (NASA-TLX equivalent)
  circadianPhase: string;
  pupilGazeStability: number; // 0-100%
  breathingRate: number; // breaths per min
}

export interface EnvironmentalContext {
  ambientNoiseDb: number;
  ambientLux: number;
  motionState: 'Stationary / Desk' | 'Brisk Walking' | 'Urban Transit' | 'Night Rest' | 'Workout High Motion';
  timeOfDay: string;
  calendarProximity: string;
  batteryLevel: number;
}

export interface SuggestedAction {
  id: string;
  label: string;
  type: string;
  icon: string;
  payloadPreview?: string;
}

export interface IntentPrediction {
  id?: string;
  title: string;
  category: 'Communication' | 'Productivity' | 'Ambient Harmony' | 'Navigation & Mobility' | 'Cognitive Recovery' | 'System Fluidity';
  confidence: number;
  summary: string;
  suggestedActions: SuggestedAction[];
  cognitiveState: string;
  rationale: string;
  invisibleUIEffect: 'vortex_absorb' | 'quantum_ripple' | 'gentle_converge' | 'ambient_halo' | 'crystal_shatter';
  timestamp?: number;
}

export interface ExecutionResult {
  status: 'completed' | 'pending' | 'failed';
  headline: string;
  details: string;
  generatedContent?: string | null;
  hapticProfile: string;
  latencyMs?: number;
  timestamp?: string;
}

export interface PresetScenario {
  id: string;
  name: string;
  tagline: string;
  icon: string;
  color: string;
  biometrics: BiometricTelemetry;
  context: EnvironmentalContext;
  gesture: MicroGesture;
  previewIntent: IntentPrediction;
}
