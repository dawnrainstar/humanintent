import React, { useState } from 'react';
import { Sparkles, Volume2, VolumeX, Cpu, Camera, Info, Radio } from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface HeaderProps {
  onOpenArchitecture: () => void;
  onOpenOpticalScanner: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenArchitecture,
  onOpenOpticalScanner,
}) => {
  const [isMuted, setIsMuted] = useState(soundEngine.getIsMuted());

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    soundEngine.setMuted(nextMuted);
    setIsMuted(nextMuted);
    if (!nextMuted) {
      soundEngine.playMicroTick(800);
    }
  };

  return (
    <header className="w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
        {/* Brand & Concept Identity */}
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-sky-500 via-indigo-500 to-purple-600 p-[1px] shadow-lg shadow-sky-500/20">
            <div className="w-full h-full bg-slate-950 rounded-2xl flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-sky-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-base font-bold tracking-tight text-white">Algorithmic Intuition</h1>
              <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-sky-950/80 text-sky-400 border border-sky-800/50">
                INVISIBLE OS
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Zero-menu mobile interface predicting human intent via micro-gestures & biometrics
            </p>
          </div>
        </div>

        {/* Global Toolbar Controls */}
        <div className="flex items-center space-x-2">
          {/* Audio Haptics Toggle */}
          <button
            onClick={handleToggleMute}
            title={isMuted ? 'Unmute Haptic Audio' : 'Mute Haptic Audio'}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition active:scale-95 text-xs flex items-center space-x-1.5"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-slate-500" /> : <Volume2 className="w-4 h-4 text-sky-400" />}
            <span className="hidden md:inline">{isMuted ? 'Muted' : 'Haptics'}</span>
          </button>

          {/* Optical Scanner Camera Modal */}
          <button
            onClick={onOpenOpticalScanner}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition active:scale-95 text-xs flex items-center space-x-1.5"
          >
            <Camera className="w-4 h-4 text-emerald-400" />
            <span className="hidden md:inline">Optical Lens</span>
          </button>

          {/* Neural Architecture Inspector */}
          <button
            onClick={onOpenArchitecture}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition active:scale-95 text-xs flex items-center space-x-1.5"
          >
            <Cpu className="w-4 h-4 text-indigo-400" />
            <span className="hidden sm:inline">Architecture</span>
          </button>
        </div>
      </div>
    </header>
  );
};
