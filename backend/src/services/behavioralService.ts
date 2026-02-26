import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
dotenv.config();

// The schema matching the Mongoose CareerDNA definition
export interface BehavioralVector {
  risk_appetite: number;
  systems_thinking: number;
  execution_bias: number;
  innovation_drive: number;
}

export const extractBehavioralVector = async (resumeText: string): Promise<BehavioralVector> => {
  if (!process.env.GEMINI_API_KEY) {
    console.warn("No Gemini API key, using mock behavioral vector.");
    return mockBehavioralVector();
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    // Using gemini-2.5-flash since this is structured text extraction
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `
        You are an elite psychological behavioral analyst for a tech career OS.
        Analyze the tone, action verbs, project descriptions, and framing of the following resume text.
        Extract a structured Behavioral Intelligence Vector profiling the candidate's core traits on a 0.0 to 1.0 scale.
        
        Definitions:
        - risk_appetite: Tolerance for ambiguity, leading refactors, or taking zero-to-one projects vs optimizing established systems.
        - systems_thinking: Building architecture, CI/CD, and sweeping cross-team abstractions vs siloed feature delivery.
        - execution_bias: Direct shipment of code, high velocity, and shipping rate.
        - innovation_drive: Use of bleeding-edge tools, R&D, or creating novel paradigms.

        Return ONLY a JSON object exactly matching this schema:
        { "risk_appetite": 0.0, "systems_thinking": 0.0, "execution_bias": 0.0, "innovation_drive": 0.0 }
        
        Resume Text: ${resumeText.substring(0, 4000)}
      `,
      config: {
          responseMimeType: 'application/json'
      }
    });

    const jsonStr = response.text || "{}";
    const data = JSON.parse(jsonStr) as BehavioralVector;
    
    return {
      risk_appetite: data.risk_appetite ?? 0.5,
      systems_thinking: data.systems_thinking ?? 0.5,
      execution_bias: data.execution_bias ?? 0.5,
      innovation_drive: data.innovation_drive ?? 0.5
    };
    
  } catch (error) {
    console.error("Gemini behavioral extraction failed:", error);
    return mockBehavioralVector();
  }
};

const mockBehavioralVector = (): BehavioralVector => {
  return {
    risk_appetite: 0.62,
    systems_thinking: 0.81,
    execution_bias: 0.74,
    innovation_drive: 0.68
  };
};
