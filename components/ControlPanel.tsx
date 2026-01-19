import React from 'react';
import { TerrainConfig, ViewMode, Preset } from '../types';
import { Sliders, Mountain, Waves, Maximize, Activity, Grip, Layers, Move, Settings2 } from 'lucide-react';

interface Props {
  config: TerrainConfig;
  onChange: (newConfig: TerrainConfig) => void;
  viewMode: ViewMode;
  onToggleView: () => void;
}

const PRESETS: Preset[] = [
    { 
        name: 'Default', 
        config: { scale: 50, roughness: 0.5, persistence: 0.5, lacunarity: 2.0, octaves: 4, waterLevel: 0.35, heightMultiplier: 1.0 } 
    },
    { 
        name: 'Archipelago', 
        config: { scale: 30, roughness: 0.2, persistence: 0.6, lacunarity: 2.5, octaves: 6, waterLevel: 0.6, heightMultiplier: 1.2 } 
    },
    { 
        name: 'Shattered Lands', 
        config: { scale: 80, roughness: 1.2, persistence: 0.7, lacunarity: 3.0, octaves: 8, waterLevel: 0.2, heightMultiplier: 2.0 } 
    },
    { 
        name: 'Rolling Hills', 
        config: { scale: 60, roughness: 0.1, persistence: 0.4, lacunarity: 1.5, octaves: 3, waterLevel: 0.1, heightMultiplier: 0.8 } 
    },
    { 
        name: 'Alien Swampland', 
        config: { scale: 120, roughness: 0.8, persistence: 0.8, lacunarity: 4.0, octaves: 5, waterLevel: 0.5, heightMultiplier: 0.6 } 
    }
];

const ControlPanel: React.FC<Props> = ({ config, onChange, viewMode, onToggleView }) => {
  
  const update = (key: keyof TerrainConfig, value: number) => {
    onChange({ ...config, [key]: value });
  };

  const applyPreset = (preset: Preset) => {
      onChange({ ...config, ...preset.config });
  };

  return (
    <div className="flex flex-col gap-6 p-6 bg-primary-900/50 backdrop-blur-md rounded-xl border border-primary-700 h-full overflow-y-auto scrollbar-thin">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-primary-100 flex items-center gap-2">
            <Sliders className="w-5 h-5 text-primary-400"/> Generator
        </h2>
        <div className="flex bg-primary-950 rounded-lg p-1 border border-primary-800">
            <button 
                onClick={onToggleView}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${viewMode === ViewMode.TOPOLOGICAL ? 'bg-primary-600 text-white' : 'text-primary-400 hover:text-primary-200'}`}
            >
                2D
            </button>
            <button 
                onClick={onToggleView}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${viewMode === ViewMode.ISOMETRIC ? 'bg-primary-600 text-white' : 'text-primary-400 hover:text-primary-200'}`}
            >
                3D
            </button>
        </div>
      </div>

      {/* Presets */}
      <div className="space-y-2">
          <label className="text-xs text-primary-500 font-bold uppercase tracking-wider">Presets</label>
          <div className="flex flex-wrap gap-2">
              {PRESETS.map(p => (
                  <button
                    key={p.name}
                    onClick={() => applyPreset(p)}
                    className="px-2 py-1 text-xs rounded bg-primary-800/50 border border-primary-700 hover:bg-primary-700 text-primary-300 transition-colors"
                  >
                      {p.name}
                  </button>
              ))}
          </div>
      </div>

      <hr className="border-primary-800" />

      {/* Basic Controls */}
      <div className="space-y-5">
        <label className="text-xs text-primary-500 font-bold uppercase tracking-wider flex items-center gap-2">
            <Mountain className="w-3 h-3"/> Topography
        </label>
        
        {/* Scale */}
        <div className="space-y-1">
            <div className="flex justify-between text-xs text-primary-300">
                <span>Noise Scale</span>
                <span>{config.scale}</span>
            </div>
            <input 
                type="range" min="10" max="150" step="1" 
                value={config.scale}
                onChange={(e) => update('scale', parseFloat(e.target.value))}
                className="w-full h-1.5 bg-primary-800 rounded-lg appearance-none cursor-pointer accent-primary-500"
            />
        </div>

        {/* Height Multiplier */}
        <div className="space-y-1">
            <div className="flex justify-between text-xs text-primary-300">
                <span>Elevation</span>
                <span>{config.heightMultiplier}x</span>
            </div>
            <input 
                type="range" min="0.1" max="3.0" step="0.1" 
                value={config.heightMultiplier}
                onChange={(e) => update('heightMultiplier', parseFloat(e.target.value))}
                className="w-full h-1.5 bg-primary-800 rounded-lg appearance-none cursor-pointer accent-primary-500"
            />
        </div>

        {/* Water Level */}
        <div className="space-y-1">
            <div className="flex justify-between text-xs text-primary-300">
                <span>Sea Level</span>
                <span>{config.waterLevel}</span>
            </div>
            <input 
                type="range" min="0" max="1" step="0.05" 
                value={config.waterLevel}
                onChange={(e) => update('waterLevel', parseFloat(e.target.value))}
                className="w-full h-1.5 bg-primary-800 rounded-lg appearance-none cursor-pointer accent-primary-500"
            />
        </div>
      </div>

      <hr className="border-primary-800" />

      {/* Advanced Noise Controls */}
      <div className="space-y-5">
        <label className="text-xs text-primary-500 font-bold uppercase tracking-wider flex items-center gap-2">
            <Settings2 className="w-3 h-3"/> Noise Mechanics
        </label>

        {/* Octaves */}
        <div className="space-y-1">
            <div className="flex justify-between text-xs text-primary-300">
                <span className="flex items-center gap-1" title="Layers of noise detail"><Layers className="w-3 h-3"/> Octaves</span>
                <span>{config.octaves}</span>
            </div>
            <input 
                type="range" min="1" max="8" step="1" 
                value={config.octaves}
                onChange={(e) => update('octaves', parseInt(e.target.value))}
                className="w-full h-1.5 bg-primary-800 rounded-lg appearance-none cursor-pointer accent-primary-500"
            />
        </div>

        {/* Persistence */}
        <div className="space-y-1">
            <div className="flex justify-between text-xs text-primary-300">
                <span className="flex items-center gap-1" title="How quickly amplitude diminishes"><Activity className="w-3 h-3"/> Persistence</span>
                <span>{config.persistence}</span>
            </div>
            <input 
                type="range" min="0.1" max="1.0" step="0.05" 
                value={config.persistence}
                onChange={(e) => update('persistence', parseFloat(e.target.value))}
                className="w-full h-1.5 bg-primary-800 rounded-lg appearance-none cursor-pointer accent-primary-500"
            />
        </div>

        {/* Lacunarity */}
        <div className="space-y-1">
            <div className="flex justify-between text-xs text-primary-300">
                <span className="flex items-center gap-1" title="How quickly frequency increases"><Waves className="w-3 h-3"/> Lacunarity</span>
                <span>{config.lacunarity}</span>
            </div>
            <input 
                type="range" min="1.0" max="4.0" step="0.1" 
                value={config.lacunarity}
                onChange={(e) => update('lacunarity', parseFloat(e.target.value))}
                className="w-full h-1.5 bg-primary-800 rounded-lg appearance-none cursor-pointer accent-primary-500"
            />
        </div>

        {/* Roughness (Legacy/Post-process) */}
        <div className="space-y-1">
             <div className="flex justify-between text-xs text-primary-300">
                <span className="flex items-center gap-1" title="Shaping curve"><Grip className="w-3 h-3"/> Erosion</span>
                <span>{config.roughness}</span>
            </div>
            <input 
                type="range" min="0" max="1.5" step="0.1" 
                value={config.roughness}
                onChange={(e) => update('roughness', parseFloat(e.target.value))}
                className="w-full h-1.5 bg-primary-800 rounded-lg appearance-none cursor-pointer accent-primary-500"
            />
        </div>
      </div>

       <hr className="border-primary-800" />

      {/* Position Offset */}
      <div className="space-y-3">
         <label className="text-xs text-primary-500 font-bold uppercase tracking-wider flex items-center gap-2">
            <Move className="w-3 h-3"/> Position
        </label>
        <div className="grid grid-cols-2 gap-4">
             <div className="space-y-1">
                <div className="flex justify-between text-xs text-primary-300">X Offset</div>
                <input 
                    type="range" min="-100" max="100" step="1" 
                    value={config.offsetX}
                    onChange={(e) => update('offsetX', parseFloat(e.target.value))}
                    className="w-full h-1.5 bg-primary-800 rounded-lg appearance-none cursor-pointer accent-primary-500"
                />
            </div>
            <div className="space-y-1">
                <div className="flex justify-between text-xs text-primary-300">Y Offset</div>
                <input 
                    type="range" min="-100" max="100" step="1" 
                    value={config.offsetY}
                    onChange={(e) => update('offsetY', parseFloat(e.target.value))}
                    className="w-full h-1.5 bg-primary-800 rounded-lg appearance-none cursor-pointer accent-primary-500"
                />
            </div>
        </div>
      </div>

      {/* Seed & Grid */}
      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-primary-800">
            <button 
                onClick={() => update('seed', Math.random())}
                className="px-4 py-2 bg-primary-700 hover:bg-primary-600 text-white rounded-lg text-sm transition-colors shadow-lg shadow-primary-900/50"
            >
                Randomize Seed
            </button>
            <div className="text-right">
                 <select 
                    value={config.gridSize}
                    onChange={(e) => update('gridSize', parseInt(e.target.value))}
                    className="bg-primary-800 border-none text-primary-200 text-sm rounded focus:ring-1 focus:ring-primary-500 w-full p-2"
                 >
                    <option value="64">Low (64x)</option>
                    <option value="100">Medium (100x)</option>
                    <option value="150">High (150x)</option>
                    <option value="200">Ultra (200x)</option>
                 </select>
            </div>
        </div>
    </div>
  );
};

export default ControlPanel;