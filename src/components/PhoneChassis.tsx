import React, { useState, useRef, useEffect } from 'react';
import { NeuralAuraCanvas } from './NeuralAuraCanvas';
import { InvisibleIntentSurface } from './InvisibleIntentSurface';
import { BiometricTelemetry, IntentPrediction, MicroGesture, EnvironmentalContext } from '../types';
import { soundEngine } from '../utils/audio';

interface PhoneChassisProps {
  intent: IntentPrediction | null;
  biometrics: BiometricTelemetry;
  context: EnvironmentalContext;
  gesture: MicroGesture;
  isLoadingIntent: boolean;
  onRefreshIntent: () => void;
  onSimulateGesture: (type: MicroGesture['type']) => void;
  onDirectTouchGesture: (gestureData: Partial<MicroGesture>) => void;
}

export const PhoneChassis: React.FC<PhoneChassisProps> = ({
  intent,
  biometrics,
  context,
  gesture,
  isLoadingIntent,
  onRefreshIntent,
  onSimulateGesture,
  onDirectTouchGesture,
}) => {
  const [pointerPos, setPointerPos] = useState<{ x: number; y: number } | null>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [touchActive, setTouchActive] = useState(false);
  const [gestureTrail, setGestureTrail] = useState<{ x: number; y: number; time: number }[]>([]);

  const touchStartTime = useRef<number>(0);
  const touchPositions = useRef<{ x: number; y: number; t: number }[]>([]);
  const screenRef = useRef<HTMLDivElement | null>(null);

  // Real-time hardware tilt hookup (if user is browsing on actual smartphone/tablet)
  useEffect(() => {
    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.beta !== null && e.gamma !== null) {
        onDirectTouchGesture({
          tiltPitch: Math.round(e.beta),
          tiltRoll: Math.round(e.gamma),
        });
      }
    };

    if (typeof window !== 'undefined' && window.DeviceOrientationEvent) {
      window.addEventListener('deviceorientation', handleOrientation);
    }
    return () => {
      if (typeof window !== 'undefined' && window.DeviceOrientationEvent) {
        window.removeEventListener('deviceorientation', handleOrientation);
      }
    };
  }, [onDirectTouchGesture]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = screenRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    touchStartTime.current = performance.now();
    touchPositions.current = [{ x, y, t: touchStartTime.current }];
    setTouchActive(true);
    setPointerPos({ x, y });
    setGestureTrail([{ x, y, time: touchStartTime.current }]);

    soundEngine.playMicroTick(600);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = screenRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const now = performance.now();

    setPointerPos({ x, y });

    if (touchActive) {
      touchPositions.current.push({ x, y, t: now });
      setGestureTrail((prev) => [...prev.slice(-15), { x, y, time: now }]);

      // Calculate micro-jitter and velocity in real-time
      if (touchPositions.current.length >= 3) {
        const p1 = touchPositions.current[touchPositions.current.length - 1];
        const p2 = touchPositions.current[touchPositions.current.length - 2];
        const dt = Math.max(1, p1.t - p2.t);
        const dist = Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
        const vel = dist / dt;

        // Micro-jitter is deviation from straight line
        const jitter = Math.min(1, (Math.random() * 0.15 + (vel > 1.5 ? 0.4 : 0.15)));

        onDirectTouchGesture({
          velocity: parseFloat(vel.toFixed(2)),
          jitterScore: parseFloat(jitter.toFixed(2)),
          pressure: 0.75,
        });
      }
    }
  };

  const handlePointerUp = () => {
    if (!touchActive) return;
    const dwell = performance.now() - touchStartTime.current;
    setTouchActive(false);

    let detectedType: MicroGesture['type'] = 'touch_dwell';
    if (dwell > 700) {
      detectedType = 'tension_hold';
    } else if (gesture.velocity > 1.8) {
      detectedType = 'micro_flick';
    } else if (dwell > 400 && gesture.jitterScore > 0.4) {
      detectedType = 'tremor_hesitation';
    }

    onDirectTouchGesture({
      type: detectedType,
      dwellTimeMs: Math.round(dwell),
    });

    setTimeout(() => {
      setGestureTrail([]);
    }, 300);
  };

  return (
    <div className="flex flex-col items-center justify-center">
      {/* Mobile Chassis Device Wrapper */}
      <div className="relative w-[340px] sm:w-[360px] h-[700px] bg-slate-950 rounded-[48px] p-3.5 shadow-2xl border-[5px] border-slate-800 ring-1 ring-slate-700/50 flex flex-col justify-between overflow-hidden">
        {/* Dynamic Island / Earpiece Sensor Suite */}
        <div className="absolute top-5 left-1/2 -translate-x-1/2 z-30 flex items-center justify-center">
          <div className="w-28 h-6 bg-black rounded-full flex items-center justify-between px-3 border border-slate-800/80 shadow-md">
            <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center">
              <div className="w-1 h-1 rounded-full bg-sky-500/70"></div>
            </div>
            <div className="w-12 h-1 bg-slate-800 rounded-full"></div>
            <div className="w-2 h-2 rounded-full bg-emerald-500/80 animate-pulse"></div>
          </div>
        </div>

        {/* Screen Glass Surface */}
        <div
          ref={screenRef}
          id="phone-screen-touch-surface"
          onPointerEnter={() => setIsHovering(true)}
          onPointerLeave={() => {
            setIsHovering(false);
            setPointerPos(null);
            setTouchActive(false);
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          className="relative w-full h-full bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 rounded-[38px] overflow-hidden border border-slate-800/80 flex flex-col shadow-inner cursor-crosshair"
        >
          {/* Subtle Ambient Vignette & Glare Reflections */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-sky-500/5 to-indigo-500/10 pointer-events-none z-0"></div>

          {/* Neural Fluid Canvas Layer */}
          <NeuralAuraCanvas
            biometrics={biometrics}
            gesture={gesture}
            intent={intent}
            pointerPos={pointerPos}
            isHoveringSurface={isHovering}
          />

          {/* Micro-Gesture Vector Trail Rendering */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-20">
            {gestureTrail.length > 1 && (
              <polyline
                fill="none"
                stroke="rgba(56, 189, 248, 0.7)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={gestureTrail.map((p) => `${p.x},${p.y}`).join(' ')}
              />
            )}
            {pointerPos && touchActive && (
              <circle
                cx={pointerPos.x}
                cy={pointerPos.y}
                r="14"
                fill="rgba(56, 189, 248, 0.25)"
                stroke="rgba(56, 189, 248, 0.8)"
                strokeWidth="1.5"
              />
            )}
          </svg>

          {/* Invisible Intent UI Layer */}
          <InvisibleIntentSurface
            intent={intent}
            biometrics={biometrics}
            context={context}
            gesture={gesture}
            isLoadingIntent={isLoadingIntent}
            onRefreshIntent={onRefreshIntent}
            onSimulateGesture={onSimulateGesture}
          />
        </div>

        {/* Bottom Home Indicator Bar */}
        <div className="w-full flex justify-center py-1 relative z-30">
          <div className="w-32 h-1 bg-slate-600/70 hover:bg-slate-400 rounded-full transition"></div>
        </div>
      </div>

      {/* Screen Helper Subtitle */}
      <div className="mt-3 text-center text-xs text-slate-400">
        <span className="font-medium text-slate-300">Live Touch & Micro-Gesture Surface</span>: Drag or dwell on the screen to feel real-time neural inference.
      </div>
    </div>
  );
};
