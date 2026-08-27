import React from 'react';
import { PRESET_SCENARIOS } from '../data/scenarios';
import { PresetScenario } from '../types';
import { Train, Moon, AlertCircle, Footprints, Home, Sparkles } from 'lucide-react';

interface ScenarioSelectorProps {
  selectedScenarioId: string;
  onSelectScenario: (scenario: PresetScenario) => void;
  onTriggerDeepGeminiAnalysis: () => void;
  isAnalyzing: boolean;
}

export const ScenarioSelector: React.FC<ScenarioSelectorProps> = ({
  selectedScenarioId,
  onSelectScenario,
  onTriggerDeepGeminiAnalysis,
  isAnalyzing,
}) => {
  const getScenarioIcon = (iconName: string) => {
    switch (iconName) {
      case 'Train': return <Train className="w-4 h-4" />;
      case 'Moon': return <Moon className="w-4 h-4" />;
      case 'AlertCircle': return <AlertCircle className="w-4 h-4" />;
      case 'Footprints': return <Footprints className="w-4 h-4" />;
      case 'Home': return <Home className="w-4 h-4" />;
      default: return <Sparkles className="w-4 h-4" />;
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 backdrop-blur-xl shadow-xl space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-white tracking-tight">Environmental Scenarios</h3>
          <p className="text-xs text-slate-400">Contextual human states that trigger zero-menu UI manifestation</p>
        </div>
        <button
          onClick={onTriggerDeepGeminiAnalysis}
          disabled={isAnalyzing}
          className="flex items-center space-x-1.5 bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white text-xs font-medium px-3 py-1.5 rounded-full shadow-md transition active:scale-95 disabled:opacity-50"
        >
          <Sparkles className={`w-3.5 h-3.5 ${isAnalyzing ? 'animate-spin' : ''}`} />
          <span>{isAnalyzing ? 'Synthesizing...' : 'Deep Gemini Reasoning'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 pt-1">
        {PRESET_SCENARIOS.map((scenario) => {
          const isSelected = selectedScenarioId === scenario.id;
          return (
            <button
              key={scenario.id}
              onClick={() => onSelectScenario(scenario)}
              className={`p-3 rounded-2xl border text-left transition flex flex-col justify-between ${
                isSelected
                  ? 'bg-slate-800 border-sky-500 shadow-md ring-1 ring-sky-500/50'
                  : 'bg-slate-950/60 hover:bg-slate-800/60 border-slate-800 text-slate-300'
              }`}
            >
              <div className="flex items-center space-x-2 mb-2">
                <div
                  className="w-7 h-7 rounded-xl flex items-center justify-center text-white"
                  style={{ backgroundColor: `${scenario.color}33`, borderColor: scenario.color }}
                >
                  {getScenarioIcon(scenario.icon)}
                </div>
                <div className="text-xs font-semibold text-white truncate">{scenario.name}</div>
              </div>
              <div className="text-[11px] text-slate-400 line-clamp-2 leading-tight">
                {scenario.tagline}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
