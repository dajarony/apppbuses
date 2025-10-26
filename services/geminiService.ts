
import { GoogleGenAI, GroundingChunk, Modality } from "@google/genai";
import { LocationCoords } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getTransitResponse(prompt: string, location: LocationCoords | null) {
  const model = "gemini-2.5-flash";
  const systemInstruction = `You are an expert transit planning assistant. Provide clear, concise, and helpful public transit directions. Use the user's location when available to give relevant results. Format your response using markdown.`;

  const response = await ai.models.generateContent({
    model,
    // FIX: Simplified the contents to pass the prompt directly as a string, following Gemini API guidelines for single-turn text queries.
    contents: prompt,
    config: {
      systemInstruction,
      tools: [{ googleMaps: {} }],
      toolConfig: location ? {
        retrievalConfig: {
          latLng: {
            latitude: location.latitude,
            longitude: location.longitude,
          }
        }
      } : undefined
    },
  });

  const groundingChunks: GroundingChunk[] = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

  return {
    text: response.text,
    groundingChunks,
  };
}

export async function getTextToSpeech(text: string): Promise<string | null> {
    const model = "gemini-2.5-flash-preview-tts";
    const prompt = `Read the following text naturally: ${text}`;
    
    const response = await ai.models.generateContent({
      model,
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    return base64Audio || null;
}
