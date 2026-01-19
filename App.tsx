import React, { useState } from 'react';
import TerrainVisualizer from './components/TerrainVisualizer';
import ControlPanel from './components/ControlPanel';
import GeminiContext from './components/GeminiContext';
import { TerrainConfig, ViewMode } from './types';
import { Leaf } from 'lucide-react';

const App: React.FC = () => {
  const [config, setConfig] = useState<TerrainConfig>({
    scale: 50,
    roughness: 0.5,
    persistence: 0.5,
    lacunarity: 2.0,
    octaves: 4,
    waterLevel: 0.35,
    heightMultiplier: 1.0,
    seed: Math.random(),
    gridSize: 100,
    offsetX: 0,
    offsetY: 0
  });

  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.TOPOLOGICAL);

  const toggleView = () => {
    setViewMode(prev => prev === ViewMode.TOPOLOGICAL ? ViewMode.ISOMETRIC : ViewMode.TOPOLOGICAL);
  };

  const handleApplyAIParams = (newParams: Partial<TerrainConfig>) => {
    setConfig(prev => ({ ...prev, ...newParams }));
  };

  return (
    <div className="min-h-screen bg-primary-950 text-primary-50 font-sans selection:bg-emerald-500 selection:text-white">
      {/* Header */}
      <header className="h-16 border-b border-primary-900 flex items-center justify-between px-6 bg-primary-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-tr from-emerald-600 to-primary-400 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-900/50">
            <Leaf className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white">
            Terra<span className="text-primary-400">Forge</span> AI
          </h1>
        </div>
        <div className="text-xs text-primary-500 font-mono hidden md:block">
          v1.1.0 • POWERED BY GEMINI 2.5
        </div>
      </header>

      {/* Main Content */}
      <main className="p-4 md:p-6 lg:h-[calc(100vh-4rem)] flex flex-col lg:flex-row gap-6">
        
        {/* Left Column: Visualizer (Takes up most space) */}
        <div className="lg:flex-[2] h-[500px] lg:h-full min-h-[400px]">
          <TerrainVisualizer config={config} mode={viewMode} />
        </div>

        {/* Right Column: Controls & AI (Stacked) */}
        <div className="lg:flex-1 flex flex-col gap-6 min-w-[320px] lg:h-full lg:overflow-y-auto pr-1">
          
          <div className="flex-none max-h-[60%] lg:max-h-[50%] overflow-y-auto">
             <ControlPanel 
                config={config} 
                onChange={setConfig} 
                viewMode={viewMode}
                onToggleView={toggleView}
             />
          </div>

          <div className="flex-1 min-h-[300px]">
             <GeminiContext 
                config={config} 
                onApplyContext={handleApplyAIParams} 
             />
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;