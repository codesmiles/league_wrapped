
import { GoogleGenAI, Type } from "@google/genai";
import { RecapData, RecapTextData } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const recapSchema = {
  type: Type.OBJECT,
  properties: {
    title: { 
        type: Type.STRING, 
        description: "An epic, catchy title for the recap card. e.g., 'The Unseen Blade' or 'The Unstoppable Force'." 
    },
    summary: { 
        type: Type.STRING, 
        description: "A short, engaging paragraph (2-3 sentences) summarizing their year." 
    },
    topStat: { 
        type: Type.STRING, 
        description: "A standout, impressive (but fictional) statistic. e.g., 'Dodged 15,492 skillshots'." 
    },
    playstyle: { 
        type: Type.STRING, 
        description: "A one or two-word description of their playstyle. e.g., 'Aggressive Carry' or 'Master Tactician'." 
    },
    imagePrompt: { 
        type: Type.STRING, 
        description: "A detailed, dynamic, and artistic prompt for an image generation model. It should describe an epic fantasy character or scene that represents the player's summary. e.g., 'A lone warrior with a glowing sword standing on a mountain peak under a starry sky, digital art, cinematic lighting, epic'." 
    }
  },
  required: ['title', 'summary', 'topStat', 'playstyle', 'imagePrompt']
};


export const generateRecap = async (summonerName: string): Promise<RecapData> => {
    // Step 1: Generate the textual content and the image prompt
    const textResponse = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Generate a year-in-review recap for the player "${summonerName}". Invent some plausible but impressive-sounding statistics and a memorable playstyle analysis. Keep the summary concise and shareable.`,
        config: {
            systemInstruction: "You are a witty and insightful game analyst for the popular MOBA game, 'Legends of Valor'. Your task is to generate a personalized, exciting, and slightly humorous year-in-review summary for a player based on their username. The tone should be epic and celebratory, like Spotify Wrapped.",
            responseMimeType: "application/json",
            responseSchema: recapSchema,
        },
    });

    const textData: RecapTextData = JSON.parse(textResponse.text);

    if (!textData.imagePrompt) {
        throw new Error("Failed to generate an image prompt.");
    }

    // Step 2: Generate the image using the prompt from Step 1
    const imageResponse = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: textData.imagePrompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '9:16',
        },
    });

    const base64ImageBytes = imageResponse.generatedImages[0]?.image?.imageBytes;

    if (!base64ImageBytes) {
        throw new Error("Failed to generate image from the prompt.");
    }
    
    const imageUrl = `data:image/jpeg;base64,${base64ImageBytes}`;
    
    return {
        title: textData.title,
        summary: textData.summary,
        topStat: textData.topStat,
        playstyle: textData.playstyle,
        imageUrl: imageUrl
    };
};
