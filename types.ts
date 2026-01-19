export interface TerrainConfig {
  scale: number; // Zoom level of noise
  roughness: number; // Detail/Octaves influence (Legacy/Simplified wrapper)
  persistence: number; // How much amplitude decreases per octave
  lacunarity: number; // How much frequency increases per octave
  octaves: number; // Level of detail
  waterLevel: number; // Height cutoff for water
  heightMultiplier: number; // Vertical exaggeration
  seed: number;
  gridSize: number;
  offsetX: number;
  offsetY: number;
}

export interface BiomeContext {
  name: string;
  description: string;
  recommendedParams?: Partial<TerrainConfig>;
  features: string[];
}

export interface Point3D {
  x: number;
  y: number;
  z: number;
}

export enum ViewMode {
  TOPOLOGICAL = 'TOPOLOGICAL',
  ISOMETRIC = 'ISOMETRIC'
}

export interface Preset {
  name: string;
  config: Partial<TerrainConfig>;
}