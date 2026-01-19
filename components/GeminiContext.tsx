import React, { useState } from 'react';
import { TerrainConfig, BiomeContext } from '../types';
import { generateBiomeContext } from '../services/geminiService';
import { Sparkles, Loader2, BookOpen, ArrowRight, Mountain } from 'lucide-react';

interface Props {
  config: TerrainConfig;
  onApplyContext: (newConfig: Partial<TerrainConfig>) => void;
}

const GeminiContext: React.FC<Props> = ({ config, onApplyContext }) => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [context, setContext] = useState<BiomeContext | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    const result = await generateBiomeContext(config, prompt);
    setContext(result);
    setLoading(false);
  };

  const applyAIParams = () => {
    if (context?.recommendedParams) {
      onApplyContext(context.recommendedParams);
    }
  };

  return (
    <div className="flex flex-col gap-4 p-6 bg-gradient-to-br from-primary-900/80 to-primary-950/80 backdrop-blur-md rounded-xl border border-primary-700/50 h-full relative overflow-hidden group">
      
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -z-10 transition-all duration-700 group-hover:bg-emerald-500/20"></div>

      <h2 className="text-xl font-bold text-primary-100 flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-yellow-400 animate-pulse" /> AI Context Engine
      </h2>

      <div className="space-y-3">
        <label className="text-sm text-primary-300">Describe your desired terrain</label>
        <div className="flex gap-2">
            <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., 'A volcanic archipelago with dark jagged peaks'"
                className="flex-1 bg-primary-950 border border-primary-700 rounded-lg px-4 py-2 text-sm text-primary-100 placeholder-primary-600 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all"
                onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
            />
            <button
                onClick={handleGenerate}
                disabled={loading || !prompt}
                className="bg-primary-600 hover:bg-primary-500 text-white rounded-lg px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
                {loading ? <Loader2 className="w-5 h-5 animate-spin"/> : <ArrowRight className="w-5 h-5"/>}
            </button>
        </div>
      </div>

      {context && (
        <div className="mt-4 p-4 bg-primary-950/50 rounded-lg border border-primary-800 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-serif text-emerald-300 font-bold tracking-wide">{context.name}</h3>
                {context.recommendedParams && (
                    <button 
                        onClick={applyAIParams}
                        className="text-xs bg-emerald-900/50 hover:bg-emerald-900 text-emerald-200 px-2 py-1 rounded border border-emerald-800 transition-colors"
                        title="Apply AI suggested terrain parameters"
                    >
                        Apply Params
                    </button>
                )}
            </div>
            
            <p className="text-sm text-primary-300 italic mb-4 leading-relaxed border-l-2 border-primary-700 pl-3">
                "{context.description}"
            </p>

            <div className="space-y-2">
                <div className="text-xs font-semibold text-primary-500 uppercase tracking-wider flex items-center gap-1">
                    <BookOpen className="w-3 h-3"/> Key Features
                </div>
                <div className="flex flex-wrap gap-2">
                    {context.features.map((f, i) => (
                        <span key={i} className="px-2 py-1 bg-primary-900 text-primary-200 text-xs rounded-md border border-primary-800/50">
                            {f}
                        </span>
                    ))}
                </div>
            </div>
        </div>
      )}
      
      {!context && !loading && (
          <div className="flex-1 flex items-center justify-center opacity-30">
              <div className="text-center">
                  <Mountain className="w-12 h-12 mx-auto text-primary-500 mb-2"/>
                  <p className="text-xs text-primary-400">AI Awaiting Input</p>
              </div>
          </div>
      )}
    </div>
  );
};

export default GeminiContext;