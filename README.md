Here is a comprehensive, professional `README.md` file for your project. I have preserved the banner image from your original file and expanded the sections to include installation instructions, features, and technical details based on your code.

You can copy and paste this directly into your `README.md` file.

```markdown
<div align="center">
  <img width="1200" height="475" alt="TerraForge AI Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />

  # TerraForge AI
  
  **Context-Aware Procedural Terrain Generator powered by Google Gemini 2.5**
  
  <p align="center">
    <a href="#-key-features">Key Features</a> •
    <a href="#-tech-stack">Tech Stack</a> •
    <a href="#-installation--setup">Installation</a> •
    <a href="#-usage-guide">Usage</a>
  </p>
</div>


## 📖 Overview

**TerraForge AI** bridges the gap between mathematical procedural generation and creative intent. By combining robust Perlin noise algorithms with Google's **Gemini 2.5 Flash** model, it allows users to generate complex, biome-specific terrains using both manual fine-tuning and natural language prompts.

Unlike standard noise generators, TerraForge understands context. When you ask for a *"volcanic archipelago,"* the AI doesn't just give you text—it mathematically translates your description into precise noise parameters (lacunarity, persistence, water levels) to instantly sculpt the terrain.

## 🚀 Key Features

### 🧠 AI Context Engine
* **Natural Language to Terrain:** Describe a world (e.g., *"A shattered wasteland with jagged peaks"*), and the AI analyzes the request to automatically adjust technical sliders.
* **Lore Generation:** Automatically generates a creative name, immersive description, and key ecological features for your biome.
* **Smart Parameters:** Gemini 2.5 maps semantic concepts (like "jagged" or "smooth") to mathematical noise properties (Roughness, Octaves).

### 🏔️ Advanced Terrain Mechanics
* **Fractal Brownian Motion (FBM):** Built on a custom TypeScript implementation of 2D Perlin Noise.
* **Granular Control:**
  * **Scale & Zoom:** Define the density of the terrain.
  * **Octaves & Persistence:** Control the level of fractal detail.
  * **Lacunarity:** Adjust frequency gaps between noise layers.
  * **Water Level:** Dynamic sea-level adjustment affecting biome distribution.
  * **Elevation:** Height multipliers for dramatic verticality.

### 👀 Dual-Mode Visualization
* **Topological View:** A classic 2D top-down map with dynamic biome coloring (Deep Ocean to Snowy Peaks).
* **Isometric Projection:** A simulated 3D wireframe view to visualize elevation, slopes, and terrain structure in real-time.

### 🛠️ Utility & Export
* **Preset System:** Includes built-in configurations for Archipelagos, Rolling Hills, Shattered Lands, and Alien Swamps.
* **Export Capabilities:** Download High-Res Heightmaps (`.png`) or save configuration files (`.json`).
* **Deterministic Seeds:** Share a seed to recreate the exact same world.

## 🛠️ Tech Stack

* **Framework:** [React 19](https://react.dev/)
* **Build Tool:** [Vite](https://vitejs.dev/)
* **Language:** [TypeScript](https://www.typescriptlang.org/)
* **AI Model:** [Google Gemini 2.5 Flash](https://deepmind.google/technologies/gemini/) via `@google/genai`
* **Styling:** [Tailwind CSS](https://tailwindcss.com/)
* **Visualization:** HTML5 Canvas API
* **Icons:** [Lucide React](https://lucide.dev/)

## 📦 Installation & Setup

Follow these steps to run TerraForge AI locally.

### Prerequisites
* **Node.js** (v18 or higher recommended)
* **Google Gemini API Key** (Get one [here](https://aistudio.google.com/))

### Steps

1. **Clone the repository**
   ```bash
   git clone [https://github.com/yourusername/terraforge-ai.git](https://github.com/yourusername/terraforge-ai.git)
   cd terraforge-ai

```

2. **Install dependencies**
```bash
npm install

```


3. **Configure Environment Variables**
Create a `.env.local` file in the root directory and add your API key:
```env
GEMINI_API_KEY=your_actual_api_key_here

```


4. **Run the Development Server**
npm run dev


5. **Open in Browser**
Navigate to `http://localhost:3000` to view the app.

## 🎮 Usage Guide

1. **Manual Control:** Use the sidebar sliders to adjust specific noise parameters like Scale, Roughness, and Water Level.
2. **AI Generation:**
* Locate the "AI Context Engine" panel.
* Type a description (e.g., *"A frozen tundra with many lakes"*).
* Click the arrow button.
* Review the generated lore and click **"Apply Params"** to update the terrain.


3. **Visualization:** Toggle between **2D** (Topological) and **3D** (Isometric) views using the buttons in the top header.
4. **Export:** Hover over the map area to see export buttons for saving images or JSON configs.

## 📂 Project Structure

TerraForge/
├── components/          # React UI Components
│   ├── ControlPanel.tsx     # Sliders and Inputs
│   ├── GeminiContext.tsx    # AI Interface
│   └── TerrainVisualizer.tsx # Canvas Rendering Logic
├── services/            # External API Services
│   └── geminiService.ts     # Google GenAI Integration
├── utils/               # Helper Functions
│   └── perlin.ts            # Custom Noise Algorithms
├── types.ts             # TypeScript Interfaces
└── App.tsx              # Main Application Entry


## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.


<div align="center">
<p>Built with ❤️ by Harsh Sharma</p>
</div>
