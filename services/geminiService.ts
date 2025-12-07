
// FIX: Import `Type` to use response schemas for reliable JSON output.
import { GoogleGenAI, Type } from "@google/genai";
import { CharacterStats, GameEvent, LifeStage } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const model = 'gemini-2.5-flash';

// FIX: Define a response schema to ensure the model returns structured JSON.
const eventSchema = {
    type: Type.OBJECT,
    properties: {
        description: { type: Type.STRING },
        choices: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    text: { type: Type.STRING },
                    outcome: {
                        type: Type.OBJECT,
                        properties: {
                            health: { type: Type.NUMBER },
                            happiness: { type: Type.NUMBER },
                            wealth: { type: Type.NUMBER },
                        },
                        required: ['health', 'happiness', 'wealth'],
                    }
                },
                required: ['text', 'outcome'],
            }
        }
    },
    required: ['description', 'choices'],
};


export async function getLifeEvent(age: number, lifeStage: LifeStage, stats: CharacterStats): Promise<GameEvent> {
    // FIX: The prompt is simplified because JSON formatting is now handled by the response schema.
    const prompt = `
    You are a life simulation game engine. Your task is to generate a random life event for a player based on their current age and stats.

    The player is currently ${age} years old, which is the '${lifeStage}' stage of life.
    Their current stats are:
    - Health: ${stats.health}/100
    - Happiness: ${stats.happiness}/100
    - Wealth: ${stats.wealth}/1000

    Generate a single, random life event appropriate for this stage. The event should present a scenario and 2 to 3 choices for the player to make. Keep descriptions concise (2-3 sentences).
    `;

    try {
        const response = await ai.models.generateContent({
            model,
            contents: prompt,
            // FIX: Use the responseSchema to get structured JSON from the API.
            config: {
                responseMimeType: "application/json",
                responseSchema: eventSchema,
            }
        });
        
        const text = response.text;
        if (!text) {
            throw new Error("Empty response from Gemini API");
        }
        
        // FIX: The JSON no longer needs to be manually cleaned because responseSchema ensures it's valid.
        const eventData: GameEvent = JSON.parse(text);

        // Validate the structure
        if (!eventData.description || !eventData.choices || eventData.choices.length === 0) {
            throw new Error("Invalid event structure received from API");
        }

        return eventData;
    } catch (error) {
        console.error("Error fetching life event from Gemini:", error);
        // Provide a fallback event in case of an API error to keep the game playable
        return {
            description: "A moment of quiet reflection passes. Life is calm, for now.",
            choices: [
                {
                    text: "Continue",
                    outcome: { health: 1, happiness: 1, wealth: 0 }
                }
            ]
        };
    }
}
