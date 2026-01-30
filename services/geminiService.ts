import { GoogleGenAI } from "@google/genai";
import { CREATORS } from "../constants";
import { MoodResponse, Creator } from "../types";

// Initialize Gemini
// Note: In a real production app, ensure this key is securely managed
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getCreatorRecommendation = async (mood: string): Promise<MoodResponse> => {
  try {
    const creatorListString = CREATORS.map(c => 
      `${c.name} (Genre: ${c.genre}, Bio: ${c.bio})`
    ).join('\n');

    const prompt = `
      You are an intelligent recommendation engine for "Creatorspedia", a platform for YouTube creators.
      
      Here is the list of available creators on our platform:
      ${creatorListString}

      The user's current mood or request is: "${mood}"

      Based on the user's mood, suggest ONE creator from the list above who would be perfect for them to watch right now.
      
      Return the response in strictly valid JSON format with the following keys:
      - suggestion: The exact name of the creator from the list.
      - reason: A short, friendly, 2-sentence explanation of why this creator fits their mood.
      
      Example JSON:
      {
        "suggestion": "CarryMinati",
        "reason": "Since you want to laugh and blow off some steam, his energetic roasting style will cheer you up instantly."
      }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const parsedData = JSON.parse(text);
    
    // Find the matching creator ID to help the UI link to them
    const matchedCreator = CREATORS.find(c => c.name.toLowerCase() === parsedData.suggestion.toLowerCase());

    return {
      suggestion: parsedData.suggestion,
      reason: parsedData.reason,
      creatorId: matchedCreator ? matchedCreator.id : null
    };

  } catch (error) {
    console.error("AI Service Error:", error);
    return {
      suggestion: "Creatorspedia AI",
      creatorId: null,
      reason: "I'm having a bit of trouble thinking right now, but feel free to browse the Top Charts!"
    };
  }
};
