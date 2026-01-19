// A simple implementation of Perlin Noise for terrain generation
// Based on standard permutation table algorithms

export class PerlinNoise {
  private permutation: number[];

  constructor(seed: number = Math.random()) {
    this.permutation = this.buildPermutationTable(seed);
  }

  private buildPermutationTable(seed: number): number[] {
    const p = new Uint8Array(256);
    for (let i = 0; i < 256; i++) {
      p[i] = i;
    }

    // Shuffle using the seed
    let buffer: number;
    let s = seed * 12345; 
    for (let i = 255; i > 0; i--) {
      // Simple pseudo-random using sin/seed
      const r = Math.abs(Math.sin(s + i)) * 10000;
      const j = Math.floor(r) % (i + 1);
      
      buffer = p[i];
      p[i] = p[j];
      p[j] = buffer;
    }

    // Duplicate the permutation array to avoid overflow checks
    const perm = new Array(512);
    for (let i = 0; i < 512; i++) {
      perm[i] = p[i & 255];
    }
    return perm;
  }

  private fade(t: number): number {
    return t * t * t * (t * (t * 6 - 15) + 10);
  }

  private lerp(t: number, a: number, b: number): number {
    return a + t * (b - a);
  }

  private grad(hash: number, x: number, y: number, z: number): number {
    const h = hash & 15;
    const u = h < 8 ? x : y;
    const v = h < 4 ? y : h === 12 || h === 14 ? x : z;
    return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
  }

  // 2D Perlin Noise
  public noise2D(x: number, y: number): number {
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;

    x -= Math.floor(x);
    y -= Math.floor(y);

    const u = this.fade(x);
    const v = this.fade(y);

    const A = this.permutation[X] + Y;
    const AA = this.permutation[A];
    const AB = this.permutation[A + 1];
    const B = this.permutation[X + 1] + Y;
    const BA = this.permutation[B];
    const BB = this.permutation[B + 1];

    return this.lerp(v, 
      this.lerp(u, this.grad(this.permutation[AA], x, y, 0), this.grad(this.permutation[BA], x - 1, y, 0)),
      this.lerp(u, this.grad(this.permutation[AB], x, y - 1, 0), this.grad(this.permutation[BB], x - 1, y - 1, 0))
    );
  }

  // Fractal Brownian Motion for more natural terrain
  public fbm(x: number, y: number, octaves: number, persistence: number, lacunarity: number): number {
    let total = 0;
    let frequency = 1;
    let amplitude = 1;
    let maxValue = 0;  // Used for normalizing result to 0.0 - 1.0

    for(let i=0; i<octaves; i++) {
        total += this.noise2D(x * frequency, y * frequency) * amplitude;
        
        maxValue += amplitude;
        
        amplitude *= persistence;
        frequency *= lacunarity;
    }
    
    // Normalize to roughly -1 to 1, then map to 0 to 1
    return (total / maxValue) + 0.5;
  }
}