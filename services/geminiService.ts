
import { GoogleGenAI, Type } from "@google/genai";
import { Recipe } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateRecipe = async (countryName: string, cuisineType: string): Promise<Recipe> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate a modern, gourmet recipe for a signature dish from ${countryName} (${cuisineType}). The response must be a valid JSON matching the provided schema.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          description: { type: Type.STRING },
          ingredients: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                amount: { type: Type.STRING },
                icon: { type: Type.STRING, description: "A relevant emoji for the ingredient" }
              },
              required: ["name", "amount", "icon"]
            }
          },
          steps: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          cookingTime: { type: Type.STRING },
          difficulty: { type: Type.STRING, enum: ["Easy", "Medium", "Hard"] },
          trivia: { type: Type.STRING, description: "A fun historical fact about the dish" }
        },
        required: ["name", "description", "ingredients", "steps", "cookingTime", "difficulty", "trivia"]
      }
    }
  });

  try {
    return JSON.parse(response.text.trim()) as Recipe;
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("Chef Gemini had a kitchen incident! Please try again.");
  }
};
