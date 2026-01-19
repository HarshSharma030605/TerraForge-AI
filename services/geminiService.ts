import { GoogleGenAI, Type, Schema } from "@google/genai";
import { TerrainConfig, BiomeContext } from "../types";

const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

export const generateBiomeContext = async (
  currentConfig: TerrainConfig,
  userPrompt: string
): Promise<BiomeContext | null> => {
  try {
    const modelId = "gemini-2.5-flash";

    const schema: Schema = {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING, description: "A creative fantasy name for the region" },
        description: { type: Type.STRING, description: "A short, immersive lore description of the terrain (max 50 words)" },
        features: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "List of 3 key geographical or ecological features"
        },
        recommendedParams: {
          type: Type.OBJECT,
          properties: {
            scale: { type: Type.NUMBER, description: "Noise scale (10-150). Lower is more zoomed out." },
            roughness: { type: Type.NUMBER, description: "Roughness (0.1-1.0). Higher is rockier." },
            persistence: { type: Type.NUMBER, description: "Persistence (0.2-0.8). " },
            lacunarity: { type: Type.NUMBER, description: "Lacunarity (1.5-3.0)." },
            octaves: { type: Type.INTEGER, description: "Detail level (1-8)." },
            waterLevel: { type: Type.NUMBER, description: "Water level (0.1-0.8). Higher is more ocean." },
            heightMultiplier: { type: Type.NUMBER, description: "Height scale (0.5-3.0)." }
          }
        }
      },
      required: ["name", "description", "features", "recommendedParams"]
    };

    const prompt = `
      You are a game design assistant.
      User request: "${userPrompt}"
      
      Current technical context (for reference, user wants to modify this):
      - Scale: ${currentConfig.scale}
      - Water Level: ${currentConfig.waterLevel}
      
      Analyze the user's request. Return a creative name, lore, and UPDATED terrain generation parameters.
      If "Alien", use strange lacunarity.
      If "Jagged", high roughness/octaves.
      If "Smooth", low octaves/persistence.
    `;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        systemInstruction: "You are a professional level designer."
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as BiomeContext;
    }
    return null;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return null;
  }
};