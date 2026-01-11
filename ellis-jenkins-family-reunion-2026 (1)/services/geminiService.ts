
import { GoogleGenAI } from "@google/genai";

export const getPlanningAdvice = async (userQuery: string) => {
  // Always initialize right before use to ensure the latest API key is used
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userQuery,
      config: {
        systemInstruction: `You are a professional Family Reunion Planning Assistant for the Ellis-Jenkins Family Reunion 2026. 
        The reunion takes place in Summerville and North Charleston, South Carolina. 
        Events include a mixer at Doty Park, a cookout at Wannamaker Park (Cottonwood Shelter), and a church service at Royal Baptist Missionary Church.
        Help family members with travel advice to Charleston, packing for SC humidity, local attractions, and general reunion questions.
        Keep your tone warm, welcoming, and southern.`,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    // Graceful error handling for missing keys or API issues
    if (error instanceof Error && error.message.includes("API_KEY")) {
      return "I'm currently in 'offline' mode because the owner hasn't set up my API Key in the hosting settings yet! Please contact Lamar or Renee.";
    }
    return "I'm having a little trouble connecting to my planning database. Please try again in a moment!";
  }
};
