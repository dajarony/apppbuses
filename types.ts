
export interface LocationCoords {
  latitude: number;
  longitude: number;
}

export interface GroundingChunk {
  maps?: {
    // FIX: Made uri and title optional to match the Gemini API's GroundingChunk type.
    uri?: string;
    title?: string;
    placeAnswerSources?: {
      reviewSnippets: {
        uri: string;
        text: string;
      }[];
    }[];
  };
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  groundingChunks?: GroundingChunk[];
}
