import React, { useEffect, useRef } from 'react';
import { BiometricTelemetry, IntentPrediction, MicroGesture } from '../types';

interface NeuralAuraCanvasProps {
  biometrics: BiometricTelemetry;
  gesture: MicroGesture;
  intent: IntentPrediction | null;
  pointerPos: { x: number; y: number } | null;
  isHoveringSurface: boolean;
  intensity?: number;
}

interface Particle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  pulseOffset: number;
}

export const NeuralAuraCanvas: React.FC<NeuralAuraCanvasProps> = ({
  biometrics,
  gesture,
  intent,
  pointerPos,
  isHoveringSurface,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameId = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const pulsePhaseRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || 360);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 640);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect) {
          width = canvas.width = entry.contentRect.width;
          height = canvas.height = entry.contentRect.height;
          initParticles(width, height);
        }
      }
    });

    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    const initParticles = (w: number, h: number) => {
      const count = 55;
      const particles: Particle[] = [];
      const colors = ['#38bdf8', '#818cf8', '#c084fc', '#34d399', '#f43f5e'];

      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;
        const radius = 60 + Math.random() * 110;
        const centerX = w / 2;
        const centerY = h / 2 - 40;

        particles.push({
          x: centerX + Math.cos(angle) * radius,
          y: centerY + Math.sin(angle) * radius,
          baseX: centerX + Math.cos(angle) * radius,
          baseY: centerY + Math.sin(angle) * radius,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6,
          size: 1.5 + Math.random() * 3,
          color: colors[i % colors.length],
          alpha: 0.2 + Math.random() * 0.5,
          pulseOffset: Math.random() * Math.PI * 2,
        });
      }
      particlesRef.current = particles;
    };

    initParticles(width, height);

    let lastTime = performance.now();

    const render = (time: number) => {
      const delta = (time - lastTime) / 1000;
      lastTime = time;

      // Heartbeat pulse frequency based on BPM
      const bpm = biometrics.heartRate || 75;
      const pulseSpeed = (bpm / 60) * Math.PI * 2;
      pulsePhaseRef.current += pulseSpeed * delta;

      const heartPulse = (Math.sin(pulsePhaseRef.current) + 1) * 0.5; // 0 to 1
      const cognitiveStress = biometrics.cognitiveLoad / 100;

      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2 - 30;

      // Dynamic ambient neural aura background
      const auraGradient = ctx.createRadialGradient(
        centerX + (pointerPos ? (pointerPos.x - centerX) * 0.15 : 0),
        centerY + (pointerPos ? (pointerPos.y - centerY) * 0.15 : 0),
        10,
        centerX,
        centerY,
        180 + heartPulse * 35 + (isHoveringSurface ? 40 : 0)
      );

      const auraColor =
        intent?.category === 'Cognitive Recovery'
          ? '99, 102, 241' // Indigo
          : intent?.category === 'Navigation & Mobility'
          ? '2, 132, 199' // Sky
          : intent?.category === 'Productivity'
          ? '225, 29, 72' // Rose
          : intent?.category === 'Ambient Harmony'
          ? '5, 150, 105' // Emerald
          : '14, 165, 233'; // Cyan

      auraGradient.addColorStop(0, `rgba(${auraColor}, ${0.18 + heartPulse * 0.12})`);
      auraGradient.addColorStop(0.5, `rgba(${auraColor}, ${0.06 + cognitiveStress * 0.05})`);
      auraGradient.addColorStop(1, 'rgba(15, 23, 42, 0)');

      ctx.fillStyle = auraGradient;
      ctx.fillRect(0, 0, width, height);

      // Connective synaptic filaments
      const particles = particlesRef.current;
      const pCount = particles.length;

      ctx.lineWidth = 0.75;
      for (let i = 0; i < pCount; i++) {
        for (let j = i + 1; j < pCount; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 65) {
            const lineAlpha = (1 - dist / 65) * 0.25 * (1 + heartPulse * 0.5);
            ctx.strokeStyle = `rgba(${auraColor}, ${lineAlpha})`;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Update and draw particles
      particles.forEach((p) => {
        // Gravitational pull toward pointer if hovering
        if (pointerPos && isHoveringSurface) {
          const dx = pointerPos.x - p.x;
          const dy = pointerPos.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120 && dist > 1) {
            const force = (1 - dist / 120) * 1.5;
            p.vx += (dx / dist) * force * delta * 40;
            p.vy += (dy / dist) * force * delta * 40;
          }
        } else {
          // Gentle orbital tether to base position
          const dx = p.baseX - p.x;
          const dy = p.baseY - p.y;
          p.vx += dx * 0.8 * delta;
          p.vy += dy * 0.8 * delta;
        }

        // Apply friction
        p.vx *= 0.94;
        p.vy *= 0.94;

        // Micro-jitter from gesture
        const jitter = gesture.jitterScore * (Math.random() - 0.5) * 2;
        p.x += p.vx + jitter;
        p.y += p.vy + jitter;

        // Draw particle node
        const particlePulse = Math.sin(pulsePhaseRef.current + p.pulseOffset);
        const currentSize = p.size + particlePulse * 0.8;

        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0.1, Math.min(0.9, p.alpha + particlePulse * 0.2));
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1, currentSize), 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1.0;
      });

      // Central Intention Focal Ring
      const ringRadius = 42 + heartPulse * 12 + (gesture.pressure || 0.5) * 15;
      ctx.strokeStyle = `rgba(${auraColor}, ${0.4 + heartPulse * 0.3})`;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.arc(centerX, centerY, ringRadius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Inner pulsating core
      const coreGradient = ctx.createRadialGradient(
        centerX,
        centerY,
        2,
        centerX,
        centerY,
        18 + heartPulse * 6
      );
      coreGradient.addColorStop(0, `rgba(255, 255, 255, ${0.9 + heartPulse * 0.1})`);
      coreGradient.addColorStop(0.4, `rgba(${auraColor}, 0.8)`);
      coreGradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = coreGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 18 + heartPulse * 6, 0, Math.PI * 2);
      ctx.fill();

      animFrameId.current = requestAnimationFrame(render);
    };

    animFrameId.current = requestAnimationFrame(render);

    return () => {
      if (animFrameId.current) {
        cancelAnimationFrame(animFrameId.current);
      }
      resizeObserver.disconnect();
    };
  }, [biometrics, gesture, intent, pointerPos, isHoveringSurface]);

  return (
    <canvas
      ref={canvasRef}
      id="neural-aura-canvas"
      className="absolute inset-0 w-full h-full pointer-events-none rounded-[36px]"
    />
  );
};
