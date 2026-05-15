import { GoogleGenAI, Type } from "@google/genai";
import { MODELS } from "../data/compatibility";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function identifyPhoneModel(base64Image: string): Promise<string | null> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: base64Image,
            },
          },
          {
            text: `Identify the mobile phone model in this image. 
            Return the model name as a simple string. 
            If you are strictly unsure, try to match it against these known models: ${MODELS.map(m => m.name).join(", ")}.
            If you can't identify it, return "Unknown".`,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            modelName: { type: Type.STRING }
          }
        }
      }
    });

    const json = JSON.parse(response.text);
    return json.modelName !== "Unknown" ? json.modelName : null;
  } catch (error) {
    console.error("Identification error:", error);
    return null;
  }
}
