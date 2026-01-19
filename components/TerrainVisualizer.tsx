import React, { useEffect, useRef, useMemo } from 'react';
import { PerlinNoise } from '../utils/perlin';
import { TerrainConfig, ViewMode } from '../types';
import { Download, FileJson, Image as ImageIcon } from 'lucide-react';
import * as d3 from 'd3';

interface Props {
  config: TerrainConfig;
  mode: ViewMode;
}

const TerrainVisualizer: React.FC<Props> = ({ config, mode }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Memoize noise generator so it doesn't reset on every render unless seed changes
  const noiseGenerator = useMemo(() => new PerlinNoise(config.seed), [config.seed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Canvas setup
    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);

    // Generate Height Map Data
    const gridSize = config.gridSize; // Resolution of the grid
    const cellWidth = width / gridSize;
    const cellHeight = height / gridSize;
    
    // Config Extraction
    const { scale, roughness, waterLevel, heightMultiplier, persistence, lacunarity, octaves, offsetX, offsetY } = config;
    
    const heightMap: number[][] = [];
    
    // 1. Generate Data
    for (let y = 0; y <= gridSize; y++) {
      const row: number[] = [];
      for (let x = 0; x <= gridSize; x++) {
        // Normalize x/y for noise input
        const nx = ((x / gridSize) * (scale / 10)) + offsetX;
        const ny = ((y / gridSize) * (scale / 10)) + offsetY;
        
        // FBM Noise
        let h = noiseGenerator.fbm(nx, ny, octaves, persistence, lacunarity);
        
        // Apply roughness legacy factor (optional stylistic choice to keep 'roughness' relevant alongside persistence)
        // Or we can just let persistence handle it. Let's make roughness a post-process power curve modifier.
        h = Math.pow(h, 1.0 - (roughness * 0.5)); 
        
        h = h * heightMultiplier;
        
        row.push(h);
      }
      heightMap.push(row);
    }

    if (mode === ViewMode.TOPOLOGICAL) {
      renderTopological(ctx, width, height, heightMap, gridSize, cellWidth, cellHeight, waterLevel);
    } else {
      renderIsometric(ctx, width, height, heightMap, gridSize, waterLevel, heightMultiplier);
    }

  }, [config, mode, noiseGenerator]);

  const getBiomeColor = (h: number, waterLevel: number): string => {
    if (h < waterLevel * 0.8) return '#0c4a6e'; // Deep Ocean
    if (h < waterLevel) return '#0ea5e9'; // Shallow Water
    if (h < waterLevel + 0.05) return '#fde047'; // Sand
    if (h < waterLevel + 0.3) return '#22c55e'; // Grass
    if (h < waterLevel + 0.6) return '#15803d'; // Forest
    if (h < waterLevel + 0.8) return '#57534e'; // Rock
    return '#f8fafc'; // Snow
  };

  const renderTopological = (
    ctx: CanvasRenderingContext2D, 
    w: number, 
    h: number, 
    data: number[][], 
    gridSize: number,
    cw: number,
    ch: number,
    waterLevel: number
  ) => {
    for (let y = 0; y < gridSize; y++) {
      for (let x = 0; x < gridSize; x++) {
        const heightVal = data[y][x];
        ctx.fillStyle = getBiomeColor(heightVal, waterLevel);
        ctx.fillRect(Math.floor(x * cw), Math.floor(y * ch), Math.ceil(cw), Math.ceil(ch));
      }
    }

    // Grid Overlay
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    for(let i=0; i<=gridSize; i+=5) {
        ctx.moveTo(i * cw, 0); ctx.lineTo(i * cw, h);
        ctx.moveTo(0, i * ch); ctx.lineTo(w, i * ch);
    }
    ctx.stroke();
  };

  const renderIsometric = (
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    data: number[][],
    gridSize: number,
    waterLevel: number,
    hMult: number
  ) => {
    ctx.fillStyle = '#022c22'; 
    ctx.fillRect(0,0,w,h);

    const isoW = w * 0.8;
    const isoH = h * 0.6;
    const offsetX = w / 2;
    const offsetY = h / 4;
    
    const skip = Math.max(1, Math.floor(gridSize / 40)); 

    const project = (x: number, y: number, z: number) => {
      const u = (x - y) * (isoW / gridSize) * 0.5;
      const v = (x + y) * (isoH / gridSize) * 0.5 - (z * 40); 
      return { x: offsetX + u, y: offsetY + v };
    };

    ctx.lineWidth = 1;

    // Draw Water Plane
    ctx.fillStyle = 'rgba(14, 165, 233, 0.2)';
    ctx.beginPath();
    const w1 = project(0, 0, waterLevel);
    const w2 = project(gridSize, 0, waterLevel);
    const w3 = project(gridSize, gridSize, waterLevel);
    const w4 = project(0, gridSize, waterLevel);
    ctx.moveTo(w1.x, w1.y);
    ctx.lineTo(w2.x, w2.y);
    ctx.lineTo(w3.x, w3.y);
    ctx.lineTo(w4.x, w4.y);
    ctx.closePath();
    ctx.fill();

    // Draw Terrain Wireframe
    for (let y = 0; y < gridSize - skip; y += skip) {
      for (let x = 0; x < gridSize - skip; x += skip) {
        const z = data[y][x];
        const color = getBiomeColor(z, waterLevel);
        ctx.strokeStyle = color;
        ctx.fillStyle = color;

        const p1 = project(x, y, z);
        const p2 = project(x + skip, y, data[y][x+skip]);
        const p3 = project(x, y + skip, data[y+skip][x]);

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p3.x, p3.y);
        ctx.stroke();
      }
    }
  };

  const handleDownloadImage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const link = document.createElement('a');
    link.download = `terrain-map-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleDownloadJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(config, null, 2));
    const link = document.createElement('a');
    link.download = `terrain-config-${Date.now()}.json`;
    link.href = dataStr;
    link.click();
  };

  return (
    <div className="relative w-full h-full bg-primary-900 rounded-xl overflow-hidden shadow-2xl border border-primary-700 group">
        <canvas 
            ref={canvasRef} 
            width={1200} 
            height={900} 
            className="w-full h-full object-cover"
        />
        
        {/* View Mode Indicator */}
        <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-primary-200 border border-primary-700 pointer-events-none">
            {mode === ViewMode.TOPOLOGICAL ? 'Topological View' : 'Isometric Projection'}
        </div>

        {/* Export Controls Overlay */}
        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button 
                onClick={handleDownloadImage}
                className="p-2 bg-primary-950/80 hover:bg-primary-900 text-white rounded-lg border border-primary-700 shadow-lg backdrop-blur-sm transition-all"
                title="Export Heightmap Image"
            >
                <ImageIcon className="w-4 h-4" />
            </button>
            <button 
                onClick={handleDownloadJSON}
                className="p-2 bg-primary-950/80 hover:bg-primary-900 text-white rounded-lg border border-primary-700 shadow-lg backdrop-blur-sm transition-all"
                title="Export Configuration JSON"
            >
                <FileJson className="w-4 h-4" />
            </button>
        </div>
    </div>
  );
};

export default TerrainVisualizer;