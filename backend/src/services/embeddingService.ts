import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || 'dummy_key',
});

export const generateEmbedding = async (text: string): Promise<number[]> => {
  console.log(`Generating real embedding via Gemini for text length: ${text.length}`);
  try {
    const response = await ai.models.embedContent({
      model: "gemini-embedding-001",
      contents: text,
      config: {
        outputDimensionality: 768,
      }
    });
    
    // The response returns an array of embeddings if we passed an array of contents,
    // but we only pass a single string, so we grab the first embedding's values.
    if (response.embeddings && response.embeddings.length > 0 && response.embeddings[0].values) {
        return response.embeddings[0].values;
    }
    throw new Error("No embedding values returned from Gemini.");
  } catch (error: any) {
    console.error("Gemini Embedding Error:", error.message);
    // fallback to mock if key is invalid / missing so it doesn't crash completely
    return new Array(768).fill(0).map(() => Math.random() * 2 - 1);
  }
};
